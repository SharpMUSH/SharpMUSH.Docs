#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { slug } from 'github-slugger';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUBMODULE_DOCS_PATH = path.join(__dirname, '..', 'SharpMUSH-help', 'help');
const OUTPUT_DOCS_PATH = path.join(__dirname, '..', 'src', 'content', 'docs', 'reference', 'sharpmush-help');

// Mapping of internal link patterns to Starlight-compatible links
const LINK_MAPPINGS = {
  // Pattern: [help ATTRIBUTE FLAGS|ATTRIBUTE FLAGS] -> /reference/sharpmush-help/sharpattr/#attribute-flags
  // Pattern: [help @set|@set] -> /reference/sharpmush-help/sharpcmd/#set (for commands)
  // Pattern: [help nearby()|nearby()] -> /reference/sharpmush-help/sharpfunc/#nearby (for functions)
};

// Known file titles based on filenames
const FILE_TITLES = {
  'sharptop.md': 'Top-Level Topics',
  'sharpattr.md': 'Attributes',
  'sharpchat.md': 'Chat and Channels',
  'sharpcmd.md': 'Commands',
  'sharpcode.md': 'Coding and Programming',
  'sharpconf.md': 'Configuration',
  'sharpevents.md': 'Events',
  'sharpflag.md': 'Flags',
  'sharpfunc.md': 'Functions',
  'sharphttp.md': 'HTTP Features',
  'sharplock.md': 'Locks',
  'sharpmail.md': 'Mail System',
  'sharpmedia.md': 'HTML and Media',
  'sharpwiki.md': 'Wiki',
  'markdown.md': 'Markdown',
};

// Load document mappings from JSON file
let DOC_MAPPINGS = {};

async function loadDocMappings() {
  try {
    const mappingsPath = path.join(__dirname, 'doc-mappings.json');
    const mappingsData = await fs.readFile(mappingsPath, 'utf-8');
    const parsed = JSON.parse(mappingsData);
    DOC_MAPPINGS = parsed.mappings || {};
    console.log(`Loaded ${Object.keys(DOC_MAPPINGS).length} header mappings from doc-mappings.json`);
  } catch (error) {
    console.warn('Could not load doc-mappings.json, using fallback logic:', error.message);
    console.warn('Run "node scripts/index-headers.js" to generate mappings.');
    DOC_MAPPINGS = {};
  }
}

// The id each topic heading gets on its page, by page and topic: a heading whose slug an earlier
// heading on the same page already took gets -1, -2, ..., as the site's own heading ids do, so
// @THEME after THEME() on one page links to its own heading. Aliases share their topic's id.
let TOPIC_ANCHORS = {};

export function topicAnchors(pages) {
  const anchors = {};
  for (const [doc, content] of Object.entries(pages)) {
    const topics = (anchors[doc] = {});
    for (const heading of headingIds(content)) {
      if (heading.level === 1) topics[heading.text.toUpperCase()] ??= heading.id;
    }
  }
  return anchors;
}

// Every help lookup, by its upper-cased name: the page it is on and its heading's id there. A page
// names its lookups in its help-article block: the article's lookup and aliases are its first
// heading, each section's lookup and aliases that section's heading, and a redirect is the lookup it
// names. Every page's # headings are topics too. This is how the game finds a topic, so a link
// follows the topic whichever file it is in.
let HELP_LOOKUPS = {};

export function helpLookups(pages) {
  const lookups = {};
  const redirects = [];
  for (const [doc, content] of Object.entries(pages)) {
    const block = content.match(/^<!-- help-article\s*\n([\s\S]*?)\n-->/);
    if (!block) continue;
    let article;
    try {
      article = JSON.parse(block[1]);
    } catch {
      continue;
    }
    const ids = headingIds(content);
    const add = (names, id) => {
      if (id === undefined) return;
      for (const name of names) {
        if (typeof name === 'string') lookups[name.toUpperCase().trim()] ??= { doc, id };
      }
    };
    add([article.lookup, ...(article.aliases ?? [])], ids.find((h) => h.level === 1)?.id);
    for (const section of article.sections ?? []) {
      const heading = ids.find((h) => h.level > 1 && h.text === section.heading);
      add([section.lookup, ...(section.aliases ?? [])], heading?.id);
    }
    for (const [from, to] of Object.entries(article.redirects ?? {})) {
      if (typeof to === 'string') redirects.push([from, to]);
    }
  }
  for (const [from, to] of redirects) {
    const target = lookups[to.toUpperCase().trim()];
    if (target) lookups[from.toUpperCase().trim()] ??= target;
  }
  // A page with no block, such as layout-functions, names its topics with its # headings.
  for (const [doc, content] of Object.entries(pages)) {
    for (const heading of headingIds(content)) {
      if (heading.level === 1) lookups[heading.text.toUpperCase()] ??= { doc, id: heading.id };
    }
  }
  return lookups;
}

// Each heading on a page with the id the site gives it. An alias, a # heading right under its topic
// that the conversion removes, takes its topic's id and numbers nothing.
function headingIds(content) {
  const occurrences = new Map();
  const headings = [];
  let fenced = false;
  let topic = null;
  for (const raw of content.split('\n')) {
    const line = raw.replace(/\r$/, '');
    if (/^[ \t]*```/.test(line)) fenced = !fenced;
    if (fenced) { topic = null; continue; }
    const heading = line.match(/^(#{1,6}) (.+)/);
    if (!heading) { topic = null; continue; }
    const level = heading[1].length;
    const text = heading[2].trim();
    if (level === 1 && topic !== null) {
      headings.push({ level, text, id: topic, alias: true });
      continue;
    }
    const slug = createSlugFromTitle(text);
    let id = slug;
    while (occurrences.has(id)) {
      occurrences.set(slug, occurrences.get(slug) + 1);
      id = `${slug}-${occurrences.get(slug)}`;
    }
    occurrences.set(id, 0);
    headings.push({ level, text, id });
    topic = level === 1 ? id : null;
  }
  return headings;
}

// A help file with no help-article block that holds several topics, such as sharpfunc.md, is a
// collection: the game shows each of its topics on its own, so the site does too. Each topic becomes a
// page of its own, named as the engine names a topic file (image() is image-function, @dig is
// dig-command), and the collection's page becomes an index of its topics. The index keeps every
// topic's old heading id on its link, so an old link such as sharpfunc/#image lands on the link to
// image()'s page, and the site's script follows it there.
export function splitTopics(pages) {
  const taken = new Set(Object.keys(pages));
  const split = {};
  const indexes = {};
  const sections = {};
  for (const doc of Object.keys(pages).sort()) {
    const content = pages[doc];
    if (/^<!-- help-article/.test(content)) {
      const { rest, moved } = splitSections(content, taken);
      split[doc] = rest;
      for (const section of moved) split[section.page] = section.content;
      if (moved.length > 0) sections[doc] = moved.map(({ content: _, ...entry }) => entry);
      continue;
    }
    const topics = topicGroups(content);
    if (topics.length < 2) {
      split[doc] = content;
      continue;
    }
    const ids = headingIds(content).filter((heading) => heading.level === 1 && !heading.alias);
    indexes[doc] = topics.map((topic, i) => {
      const page = topicPageName(topic.names[0], taken);
      taken.add(page);
      split[page] = topic.content;
      return { names: topic.names, page, id: ids[i].id };
    });
  }
  return { pages: split, indexes, sections };
}

// An article that gathers several functions or commands, such as channel functions, gives each one a
// ## section with its own lookup. Each of those sections gets a page of its own, as a topic of a
// collection does, and points back to the article; the article keeps its other sections. An article
// that is itself a function or command (@config and its switches) stays whole.
const NAMES_ONE = (lookup) => typeof lookup === 'string' && (/^[^\s()]+\(\)$/.test(lookup) || /^@[^\s/]+$/.test(lookup));

function splitSections(content, taken) {
  const block = content.match(/^<!-- help-article\s*\n([\s\S]*?)\n-->/);
  let article;
  try {
    article = JSON.parse(block[1]);
  } catch {
    return { rest: content, moved: [] };
  }
  const chosen = (article.sections ?? []).filter((section) => NAMES_ONE(section.lookup));
  if (NAMES_ONE(article.lookup) || chosen.length < 2) return { rest: content, moved: [] };
  const ids = headingIds(content);
  const lines = content.split('\n');
  // Where each unfenced # or ## heading starts, so a section runs to the next one.
  const starts = [];
  let fenced = false;
  lines.forEach((line, i) => {
    if (/^[ \t]*```/.test(line)) fenced = !fenced;
    const heading = !fenced && line.replace(/\r$/, '').match(/^(#{1,2}) (.+)/);
    if (heading) starts.push({ i, level: heading[1].length, text: heading[2].trim() });
  });
  const moved = [];
  const drop = new Set();
  for (const section of chosen) {
    const at = starts.findIndex((start) => start.level === 2 && start.text === section.heading);
    if (at < 0) continue;
    const from = starts[at].i;
    const to = starts[at + 1]?.i ?? lines.length;
    for (let i = from; i < to; i++) drop.add(i);
    let inFence = false;
    const body = lines.slice(from + 1, to).map((line) => {
      if (/^[ \t]*```/.test(line)) inFence = !inFence;
      return !inFence && /^###+ /.test(line) ? line.slice(1) : line;
    }).join('\n').replace(/\n*$/, '');
    const names = [section.heading, ...(section.aliases ?? []).filter((name) => typeof name === 'string')];
    const page = topicPageName(section.lookup, taken);
    taken.add(page);
    moved.push({
      names,
      page,
      id: ids.find((heading) => heading.level === 2 && heading.text === section.heading)?.id,
      content: `${names.map((name) => `# ${name}`).join('\n')}\n${body}\n\n::: seealso\n- [${article.lookup}]\n:::\n`,
    });
  }
  return { rest: lines.filter((_, i) => !drop.has(i)).join('\n'), moved };
}

// Anchors for an article's sections that moved to pages of their own, carrying their old ids, so the
// site's script follows an old link such as channel-functions/#cwho to cwho()'s page.
export function movedSectionAnchors(entries) {
  const anchors = entries.filter((entry) => entry.id)
    .map((entry) => `<a class="help-topic-moved" id="${entry.id}" href="/reference/sharpmush-help/${entry.page}/" tabindex="-1">${entry.names[0].replace(/&/g, '&amp;').replace(/</g, '&lt;')}</a>`);
  return anchors.length > 0 ? `\n<div hidden>\n${anchors.join('\n')}\n</div>\n` : '';
}

// The topics in a file: each starts at a # heading that does not follow another one (a # heading
// right under a topic's is its alias), and runs to the next. Text before the first heading goes with it.
function topicGroups(content) {
  const topics = [];
  let fenced = false;
  let previousHeading = false;
  let group = null;
  let lines = [];
  for (const line of content.split('\n')) {
    if (/^[ \t]*```/.test(line)) fenced = !fenced;
    const heading = !fenced && line.replace(/\r$/, '').match(/^# (.+)/);
    if (heading && !previousHeading) {
      if (group) {
        topics.push({ ...group, lines });
        lines = [];
      }
      group = { names: [] };
    }
    if (heading) group.names.push(heading[1].trim());
    lines.push(line);
    previousHeading = Boolean(heading);
  }
  if (group) topics.push({ ...group, lines });
  return topics.map(({ names, lines: topicLines }) => ({ names, content: topicLines.join('\n').replace(/\n*$/, '\n') }));
}

// Names for punctuation that a slug drops, so @@ and } still get a page name.
const SPELLED = { '@': 'at', '&': 'ampersand', '}': 'close-brace', '{': 'open-brace', '~': 'tilde', '"': 'quote', '+': 'plus',
  '#': 'hash', '$': 'dollar', '%': 'percent', '!': 'bang', '^': 'caret', '*': 'star', '=': 'equals', ':': 'colon', ';': 'semicolon',
  '\\': 'backslash', '|': 'bar', '[': 'open-bracket', ']': 'close-bracket', '<': 'less', '>': 'greater', '?': 'question', '.': 'dot',
  ',': 'comma', "'": 'apostrophe', '`': 'backtick' };

// A topic's page name as the engine names a topic file: image() is image-function, @dig is dig-command,
// anything else its slug. A name that is empty, or that another page already has, spells its punctuation
// out (attrib_set#() is attrib_set-hash-function, +help is plus-help); a clash after that is numbered.
export function topicPageName(title, taken = new Set()) {
  const fn = title.match(/^(.+)\(\)$/);
  const [stem, kind] = fn ? [fn[1], 'function'] : title.startsWith('@') && title.length > 1 ? [title.slice(1), 'command'] : [title, ''];
  const named = (text) => [slug(text).replace(/^-+|-+$/g, ''), kind].filter(Boolean).join('-');
  const spelled = (text) => named([...text].map((c) => SPELLED[c] ? ` ${SPELLED[c]} ` : c).join(''));
  for (const name of [named(stem), spelled(stem)]) {
    if (name && name !== kind && !taken.has(name)) return name;
  }
  const base = spelled(stem) || 'topic';
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

// A collection's page: its topics in the help's order, each linking to its page and carrying its old
// heading id, with the aliases the game also finds it by.
export function topicIndexPage(title, entries) {
  const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ids = new Set(entries.map((entry) => entry.id).filter(Boolean));
  const items = entries.map(({ names, page, id }) => {
    const link = `<a class="help-topic-moved" ${id ? `id="${escape(id)}" ` : ''}href="/reference/sharpmush-help/${page}/">${escape(names[0])}</a>`;
    // An alias keeps the id its heading would have had, so an old link to it follows its topic too.
    const aliases = names.slice(1).map((name) => {
      const aliasId = slug(name);
      const anchor = aliasId && !ids.has(aliasId) ? (ids.add(aliasId), ` id="${escape(aliasId)}"`) : '';
      return `<a class="help-topic-moved"${anchor} href="/reference/sharpmush-help/${page}/"><code>${escape(name)}</code></a>`;
    }).join(', ');
    return `<li>${link}${aliases ? ` <span class="help-topic-aliases">(also ${aliases})</span>` : ''}</li>`;
  });
  return [
    '---',
    `title: "${title.replace(/"/g, '\\"')}"`,
    `description: "SharpMUSH documentation for ${title.replace(/"/g, '\\"')}"`,
    '---',
    '',
    `Each of these ${entries.length} help topics has a page of its own.`,
    '',
    '<ul class="help-topic-index">',
    ...items,
    '</ul>',
    '',
  ].join('\n');
}

export function useLinkData({ mappings = DOC_MAPPINGS, anchors = TOPIC_ANCHORS, lookups = HELP_LOOKUPS } = {}) {
  DOC_MAPPINGS = mappings;
  TOPIC_ANCHORS = anchors;
  HELP_LOOKUPS = lookups;
}

// A heading's id as the site gives it: Starlight names headings with github-slugger, which keeps
// underscores (LINK_OK is #link_ok) and drops other punctuation ($-commands is #-commands).
function createSlugFromTitle(title) {
  return slug(title);
}

// The HTML tags help prose may use: a line break and the styling the game's terminal renderer reads.
const MARKUP_TAGS = new Set(['br', 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'del', 'font', 'span', 'color']);

// Help prose writes argument names as tags, *<width>*. Left as HTML, a browser hides them as unknown
// elements, and <title> or <body> swallow the rest of the page, so every other tag the Markdown parser
// reads as HTML is escaped to text. Code, comments and quoted attribute values are left alone. The edit
// is made on the source the node spans, not on its value, so a blockquote's `> ` prefixes stay.
export function escapeArgumentTags(content) {
  const edits = [];
  const visit = (node) => {
    if (node.type === 'html' && !node.value.startsWith('<!')) {
      const start = node.position.start.offset;
      const end = node.position.end.offset;
      const source = content.slice(start, end);
      const value = source.replace(/<!--[\s\S]*?-->|<(\/?)([A-Za-z][A-Za-z0-9-]*)((?:"[^"]*"|'[^']*'|[^"'<>])*)>/g,
        (tag, slash, name, rest) => name === undefined || MARKUP_TAGS.has(name.toLowerCase()) ? tag : `&lt;${slash}${name}${rest}&gt;`);
      if (value !== source) edits.push({ start, end, value });
    }
    node.children?.forEach(visit);
  };
  visit(fromMarkdown(content));
  return edits.reverse().reduce((text, edit) => text.slice(0, edit.start) + edit.value + text.slice(edit.end), content);
}

export function convertInternalLinks(content) {
  // Split content into sections, preserving code blocks
  const sections = [];
  let currentIndex = 0;
  
  // Find all code: HTML comments such as the help-article block, fenced blocks, then inline spans of
  // any backtick run length (``a`b``), skipping an escaped backtick (socket\`connect), which opens no span.
  const codeBlockPattern = /<!--[\s\S]*?-->|^[ \t]*```[\s\S]*?^[ \t]*```[^\n]*$|(?<![\\`])(`+)(?!`)[^\n]*?[^`\n]\1(?!`)/gm;
  let match;
  
  while ((match = codeBlockPattern.exec(content)) !== null) {
    // Add text before the code block
    if (match.index > currentIndex) {
      sections.push({
        type: 'text',
        content: content.slice(currentIndex, match.index)
      });
    }
    
    // Add the code block (unchanged)
    sections.push({
      type: 'code',
      content: match[0]
    });
    
    currentIndex = match.index + match[0].length;
  }
  
  // Add remaining text after last code block
  if (currentIndex < content.length) {
    sections.push({
      type: 'text',
      content: content.slice(currentIndex)
    });
  }
  
  // Process only text sections for link conversion
  const processedSections = sections.map(section => {
    if (section.type === 'code') {
      return section.content; // Return code unchanged
    }
    
    let textContent = section.content;
    
    // Pattern 1: [help TOPIC|DISPLAY] or [help TOPIC]
    // A topic whose own name starts with "help", such as [help search], is that topic.
    const helpLinkPattern = /(?<!\\)\[help\s+([^\]|]+?)(\|([^\]]+?))?\](?!\()/gi;
    textContent = textContent.replace(helpLinkPattern, (match, topic, pipe, display) => {
      const whole = `help ${topic}`;
      if (HELP_LOOKUPS[whole.toUpperCase().trim()]) return convertTopicToLink(whole, display || whole);
      return convertTopicToLink(topic, display || topic);
    });
    
    // Pattern 2: Simple [TOPIC] links - but be more selective. An escaped \[ is text, and a
    // bracket followed by ( is already a Markdown link.
    const simpleLinkPattern = /(?<!\\)\[([^\]]+?)\](?!\()/g;
    textContent = textContent.replace(simpleLinkPattern, (match, topic) => {
      // A name the game can look up is a topic link, as in game, whatever it looks like:
      // [%], [go], [http requests], [@http reply].
      if (HELP_LOOKUPS[topic.toUpperCase().trim()]) {
        return convertTopicToLink(topic, topic);
      }

      // Skip if this looks like it's already a markdown link
      if (topic.includes('](') || topic.includes('http') || match.includes('](')) {
        return match;
      }
      
      // Skip common non-help patterns
      if (topic.match(/^\d+$/) || topic.length < 2) {
        return match;
      }
      
      // Skip function calls and other code-like patterns
      if (topic.includes('(') && topic.includes(')')) {
        // But allow function names that are likely help topics
        if (!topic.match(/^\w+\(\)$/)) {
          return match;
        }
      }
      
      // Skip patterns that contain special characters that suggest they're not help topics
      // A known topic with a switch, such as [@THEME/LIST], is still a link.
      if (topic.includes('/') && (DOC_MAPPINGS[topic.toUpperCase().trim()] || HELP_LOOKUPS[topic.toUpperCase().trim()])) {
        return convertTopicToLink(topic, topic);
      }
      if (topic.includes('/') || topic.includes('#') || topic.includes('$') || topic.includes('&') || topic.includes('*')) {
        return match;
      }
      
      // Skip single character or very short topics that are likely not help references
      if (topic.length < 3 && !topic.match(/^[@&]/)) {
        return match;
      }
      
      return convertTopicToLink(topic, topic);
    });
    
    return textContent;
  });
  
  return processedSections.join('');
}

// Help groups lines in CommonMark custom containers, a ::: name fence line, the contents, then a bare
// ::: line. The game reads ::: seealso as the topics an entry points on to; Starlight reads none of
// them, so each becomes HTML around its contents here. A See Also block is a labelled navigation
// block, as the portal draws it, and every bracketed name in it is a help topic: it links whenever
// the game can look it up, short names such as [%] and [go] included. Code stays as written.
export const SEE_ALSO_LABEL = 'See Also';

export function convertHelpContainers(content) {
  const out = [];
  const open = [];
  let fenced = false;
  let seeAlso = null;
  for (const line of content.split('\n')) {
    if (/^[ \t]*```/.test(line)) fenced = !fenced;
    const start = fenced ? null : line.match(/^:::[ \t]*([A-Za-z][\w-]*)\b.*$/);
    const end = !fenced && open.length > 0 && /^:::[ \t]*\r?$/.test(line);
    if (start && !seeAlso) {
      const name = start[1].toLowerCase();
      open.push(name);
      if (name === 'seealso') seeAlso = [];
      else out.push(`<div class="help-container help-container-${name}">`, '');
    } else if (end) {
      if (open.pop() === 'seealso') {
        out.push(...seeAlsoBlock(seeAlso));
        seeAlso = null;
      } else {
        out.push('', '</div>', '');
      }
    } else if (seeAlso) {
      seeAlso.push(fenced ? line : linkSeeAlsoTopics(line));
    } else {
      out.push(line);
    }
  }
  if (seeAlso) out.push(...seeAlsoBlock(seeAlso));
  return out.join('\n');
}

// A See Also block whose every line is one list item naming one topic, a link or a code span, is a
// row of names; one whose items say more keeps them as a list under the label.
function seeAlsoBlock(lines) {
  const body = lines.filter((line) => line.trim() !== '');
  const names = body.length > 0 && body.every((line) => /^- (\[[^\]\n]+\]\([^)\s]+\)|`[^`\n]+`)[ \t]*\r?$/.test(line));
  return [
    `<nav class="help-see-also${names ? ' help-see-also-names' : ''}" aria-label="See also">`,
    `<span class="help-see-also-label">${SEE_ALSO_LABEL}</span>`,
    '',
    ...body,
    '',
    '</nav>',
    '',
  ];
}

function linkSeeAlsoTopics(line) {
  return line.split(/((?<![\\`])`+[^`]*?`+)/).map((part, i) => i % 2 === 1 ? part
    : part.replace(/(?<![\\\]])\[([^\]\n]+)\](?!\()/g, (match, topic) =>
      HELP_LOOKUPS[topic.toUpperCase().trim()] ? convertTopicToLink(topic, topic) : match)).join('');
}

function convertTopicToLink(topic, displayText) {
  const topicUpper = topic.toUpperCase().trim();

  const lookup = HELP_LOOKUPS[topicUpper];
  if (lookup) return `[${displayText}](/reference/sharpmush-help/${lookup.doc}/${lookup.id ? '#' + lookup.id : ''})`;
  
  // Find the appropriate document for this topic
  let targetDoc = DOC_MAPPINGS[topicUpper];
  
  // If not found in mappings, try to guess based on naming patterns
  if (!targetDoc) {
    if (topicUpper.includes('()') || topicUpper.endsWith('()')) {
      targetDoc = 'sharpfunc';
    } else if (topicUpper.startsWith('@')) {
      targetDoc = 'sharpcmd';
    } else if (topicUpper.includes('ATTRIBUTE') || topicUpper.includes('ATTR')) {
      targetDoc = 'sharpattr';
    } else if (topicUpper.includes('FLAG')) {
      targetDoc = 'sharpflag';
    } else if (topicUpper.includes('LOCK')) {
      targetDoc = 'sharplock';
    } else if (topicUpper.includes('MAIL')) {
      targetDoc = 'sharpmail';
    } else if (topicUpper.includes('CHAT') || topicUpper.includes('CHANNEL')) {
      targetDoc = 'sharpchat';
    } else if (topicUpper.includes('EVENT')) {
      targetDoc = 'sharpevents';
    } else if (topicUpper.includes('HTTP')) {
      targetDoc = 'sharphttp';
    } else if (topicUpper.includes('PUEBLO')) {
      targetDoc = 'sharpmedia';
    } else if (topicUpper.includes('REGEX')) {
      targetDoc = 'sharpconf';
    } else if (topicUpper.includes('VERB')) {
      targetDoc = 'sharpcmd';
    } else {
      targetDoc = 'sharpconf'; // Default fallback
    }
  }
  
  const slug = TOPIC_ANCHORS[targetDoc]?.[topicUpper] ?? createSlugFromTitle(topic);
  const link = `/reference/sharpmush-help/${targetDoc}/${slug ? '#' + slug : ''}`;
  
  return `[${displayText}](${link})`;
}

function convertHeadingLevels(content) {
  // Remove alias headers (consecutive # headers where subsequent ones are aliases)
  // Split content into lines to process aliases
  const lines = content.split('\n');
  const processedLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    const currentLine = lines[i];
    
    // Check if this is a # header (handle Windows line endings with \r)
    if (currentLine.match(/^# .+/)) {
      // Keep the first header in a sequence
      processedLines.push(currentLine);
      
      // Skip any immediately following # headers (these are aliases)
      while (i + 1 < lines.length && lines[i + 1].match(/^# .+/)) {
        i++; // Skip the alias
      }
    } else {
      processedLines.push(currentLine);
    }
  }
  
  content = processedLines.join('\n');
  
  // First convert ## H2 tags to ### H3 tags
  content = content.replace(/^## (.+)/gm, '### $1');
  
  // Then convert # H1 tags to ## H2 tags
  content = content.replace(/^# (.+)/gm, '## $1');
  
  return content;
}

function addFrontmatter(content, filename, { hidden = false } = {}) {
  // A topic collection keeps its known title; a single-topic file is named by its first heading
  // (already lowered to ##), so the sidebar reads "Layout Functions" rather than "layout-functions".
  const firstHeading = content.match(/^## (.+)/m)?.[1].replace(/\r$/, '');
  let title = FILE_TITLES[filename] || firstHeading || filename.replace('.md', '');
  // A single topic that shares its name with a collection ("Functions") is that topic's overview.
  if (!FILE_TITLES[filename] && Object.values(FILE_TITLES).includes(title)) title = `${title} Overview`;
  
  // Clean and escape title for YAML
  title = title
    .trim()
    .replace(/\r?\n/g, ' ') // Replace newlines with spaces
    .replace(/\s+/g, ' ') // Collapse multiple spaces
    .replace(/"/g, '\\"'); // Escape quotes
  
  // Use simple string format for YAML to avoid issues
  // A topic split out of a collection is reached from the collection's page and from links, so the
  // sidebar lists the collection rather than each of its hundreds of topics.
  const frontmatter = `---
title: "${title}"
description: "SharpMUSH documentation for ${title}"
${hidden ? 'sidebar:\n  hidden: true\n' : ''}---

`;
  
  return frontmatter + content;
}

async function ensureDirectoryExists(dirPath) {
  try {
    await fs.access(dirPath);
  } catch {
    await fs.mkdir(dirPath, { recursive: true });
  }
}

async function convertFile(source, targetFile, { hidden = false, append = '' } = {}) {
  const sourceFile = path.basename(targetFile);
  try {
    let content = source;
    
    // Convert heading levels (H1 -> H2, H2 -> H3) and remove aliases
    content = convertHeadingLevels(content);

    // Show argument names written as tags, such as <width>, as text
    content = escapeArgumentTags(content);
    
    // Convert internal links
    content = convertInternalLinks(content);

    // Draw ::: containers, such as See Also, as the game does
    content = convertHelpContainers(content);
    
    // Add Starlight frontmatter
    content = addFrontmatter(content, sourceFile, { hidden }) + append;
    
    // Ensure target directory exists
    await ensureDirectoryExists(path.dirname(targetFile));
    
    // Write converted content
    await fs.writeFile(targetFile, content, 'utf-8');
    
  } catch (error) {
    console.error(`✗ Error converting ${sourceFile}:`, error.message);
    throw error;
  }
}

// Build alias map from source files
function buildAliasMap(pages) {
  const aliasMap = {}; // Maps page -> "alias-slug" -> "main-topic-slug"; an alias is only an alias on its own page
  
  for (const [page, content] of Object.entries(pages)) {
    const lines = content.split('\n');
    const aliases = (aliasMap[page] = {});
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Check if this is a # header (handle Windows line endings)
      if (line.match(/^# .+/)) {
        // Extract the header text
        const mainTopic = line.substring(2).trim().replace(/\r$/, '');
        const mainSlug = createSlugFromTitle(mainTopic);
        
        // Check for consecutive aliases
        let j = i + 1;
        while (j < lines.length && lines[j].match(/^# .+/)) {
          const aliasTopic = lines[j].substring(2).trim().replace(/\r$/, '');
          const aliasSlug = createSlugFromTitle(aliasTopic);
          
          // Map alias to main topic
          aliases[aliasSlug] = mainSlug;
          
          j++;
        }
        
        // Skip past the aliases we just processed
        i = j - 1;
      }
    }
  }
  
  return aliasMap;
}

// Fix links in a file that point to removed aliases
async function fixAliasLinksInFile(filePath, aliasMap) {
  let content = await fs.readFile(filePath, 'utf-8');
  
  // Pattern: [text](/reference/sharpmush-help/filename/#anchor)
  const linkPattern = /\[([^\]]+)\]\(\/reference\/sharpmush-help\/([^#)]+)#([^)]+)\)/g;
  
  const newContent = content.replace(linkPattern, (match, linkText, filename, anchor) => {
    // Check if this anchor is an alias that should be replaced
    const page = filename.replace(/\/$/, '');
    const aliases = aliasMap[page] ?? {};
    // An anchor that is a topic's own heading on that page stays, even when an alias elsewhere on it slugs the same.
    const headings = new Set(Object.values(TOPIC_ANCHORS[page] ?? {}));
    if (Object.hasOwn(aliases, anchor) && !headings.has(anchor)) {
      const newAnchor = aliases[anchor];
      return `[${linkText}](/reference/sharpmush-help/${filename}#${newAnchor})`;
    }
    return match;
  });
  
  if (newContent !== content) {
    await fs.writeFile(filePath, newContent, 'utf-8');
  }
}

async function convertAllDocs() {
  try {
    console.log('Starting documentation conversion...');
    console.log(`Source: ${SUBMODULE_DOCS_PATH}`);
    console.log(`Target: ${OUTPUT_DOCS_PATH}`);
    
    // Load document mappings
    await loadDocMappings();
    
    // Ensure source directory exists
    try {
      await fs.access(SUBMODULE_DOCS_PATH);
    } catch {
      console.error(`Source directory not found: ${SUBMODULE_DOCS_PATH}`);
      console.error('Make sure the git submodule is properly initialized.');
      process.exit(1);
    }
    
    // Get list of markdown files in source directory
    const files = await fs.readdir(SUBMODULE_DOCS_PATH);
    const markdownFiles = files.filter(file => file.endsWith('.md')).sort();
    if (markdownFiles.length === 0) {
      console.warn('No markdown files found in source directory');
      return;
    }
    const source = {};
    for (const file of markdownFiles) {
      source[file.replace(/\.md$/, '')] = await fs.readFile(path.join(SUBMODULE_DOCS_PATH, file), 'utf-8');
    }

    // A collection of topics becomes one page per topic plus an index of them.
    const { pages, indexes, sections } = splitTopics(source);
    TOPIC_ANCHORS = topicAnchors(pages);
    HELP_LOOKUPS = helpLookups(pages);
    const splitOut = new Set([...Object.values(indexes), ...Object.values(sections)].flat().map((entry) => entry.page));

    console.log(`Found ${markdownFiles.length} help files: ${Object.keys(pages).length} pages, ${splitOut.size} of them topics split out of ${Object.keys(indexes).length} collections and ${Object.keys(sections).length} articles`);

    for (const [page, content] of Object.entries(pages)) {
      await convertFile(content, path.join(OUTPUT_DOCS_PATH, `${page}.md`), { hidden: splitOut.has(page), append: movedSectionAnchors(sections[page] ?? []) });
    }
    for (const [doc, entries] of Object.entries(indexes)) {
      const title = FILE_TITLES[`${doc}.md`] ?? entries[0].names[0];
      await fs.writeFile(path.join(OUTPUT_DOCS_PATH, `${doc}.md`), topicIndexPage(title, entries), 'utf-8');
    }

    console.log(`\n✅ Successfully converted ${markdownFiles.length} files`);

    // Remove pages that are no longer in the export, so a topic the help drops leaves the site
    // instead of staying published with its old text.
    const exported = new Set([...Object.keys(pages), ...Object.keys(indexes)].map((page) => `${page}.md`));
    for (const file of await fs.readdir(OUTPUT_DOCS_PATH)) {
      if (file.endsWith('.md') && !exported.has(file)) {
        await fs.unlink(path.join(OUTPUT_DOCS_PATH, file));
        console.log(`Removed ${file}: no longer in the help export`);
      }
    }
    
    // Fix links that point to removed aliases
    console.log('\nFixing links to removed aliases...');
    const aliasMap = buildAliasMap(pages);
    console.log(`Found ${Object.values(aliasMap).reduce((n, aliases) => n + Object.keys(aliases).length, 0)} aliases to check`);
    
    for (const page of Object.keys(pages)) {
      await fixAliasLinksInFile(path.join(OUTPUT_DOCS_PATH, `${page}.md`), aliasMap);
    }
    
    console.log('✅ Links updated');
    console.log(`📁 Output directory: ${OUTPUT_DOCS_PATH}`);
    
  } catch (error) {
    console.error('❌ Conversion failed:', error.message);
    process.exit(1);
  }
}

// Run the conversion
if (process.argv[1] === __filename) {
  convertAllDocs();
}
