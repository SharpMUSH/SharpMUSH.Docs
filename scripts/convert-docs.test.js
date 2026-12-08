import assert from 'node:assert/strict';
import test from 'node:test';
import { addSinceLines, convertHelpContainers, convertInternalLinks, escapeArgumentTags, helpLookups, splitTopics, topicAnchors, topicIndexPage, topicPageName, useLinkData } from './convert-docs.js';

test('links a help topic in plain text', () => {
  assert.equal(convertInternalLinks('See [@lock].'), 'See [@lock](/reference/sharpmush-help/sharpcmd/#lock).');
});

test('leaves brackets inside double-backtick code spans alone', () => {
  const line = '- ``RENDERMARKUP`IMAGE`` - Image (`![alt](url)`) rendering';
  assert.equal(convertInternalLinks(line), line);
});

test('an escaped backtick opens no code span', () => {
  assert.equal(
    convertInternalLinks('socket\\`connect fires; see [@lock] and `x`.'),
    'socket\\`connect fires; see [@lock](/reference/sharpmush-help/sharpcmd/#lock) and `x`.'
  );
});

test('leaves bracketed optional arguments in emphasis alone', () => {
  const line = '(*reason*, *name[*, *error]*)';
  assert.equal(convertInternalLinks(line), line);
});

test('links a topic to its own heading when an earlier heading on the page took its slug', () => {
  const pages = { 'layout-functions': '# theme()\n\nText.\n\n## Examples\n\n# @theme\n# @theme/light\n\nMore.\n\n# @theme/list\n' };
  useLinkData({ mappings: { 'THEME()': 'layout-functions', '@THEME': 'layout-functions', '@THEME/LIST': 'layout-functions' }, anchors: topicAnchors(pages) });
  try {
    assert.equal(
      convertInternalLinks('See [@THEME], [THEME()] and [@THEME/LIST].'),
      'See [@THEME](/reference/sharpmush-help/layout-functions/#theme-1), [THEME()](/reference/sharpmush-help/layout-functions/#theme) and [@THEME/LIST](/reference/sharpmush-help/layout-functions/#themelist).'
    );
  } finally {
    useLinkData({ mappings: {}, anchors: {} });
  }
});

test('an alias links to its topic, and an unknown topic with a slash stays text', () => {
  useLinkData({ mappings: { '@THEME/LIGHT': 'layout-functions' }, anchors: topicAnchors({ 'layout-functions': '# theme()\n# @theme\n# @theme/light\n' }) });
  try {
    assert.equal(
      convertInternalLinks('[@THEME/LIGHT] and [a/b]'),
      '[@THEME/LIGHT](/reference/sharpmush-help/layout-functions/#theme) and [a/b]'
    );
  } finally {
    useLinkData({ mappings: {}, anchors: {} });
  }
});

test('a help link goes to the page and section its lookup names, whatever the file is called', () => {
  const block = (article) => `<!-- help-article\n${JSON.stringify(article, null, 2)}\n-->\n`;
  const pages = {
    wiki: block({
      lookup: 'wiki',
      aliases: ['@WIKI'],
      sections: [{ heading: 'Editing wiki pages', lookup: 'wiki editing', aliases: ['@WIKI/CREATE'] }],
      redirects: { 'wiki authoring commands': 'wiki editing' },
    }) + '# Wiki\n\nText.\n\n## Examples\n\n## Editing wiki pages\n\nMore.\n',
  };
  useLinkData({ mappings: {}, anchors: topicAnchors(pages), lookups: helpLookups(pages) });
  try {
    assert.equal(
      convertInternalLinks('See [wiki editing], [@WIKI/CREATE], [wiki authoring commands] and [@wiki].'),
      'See [wiki editing](/reference/sharpmush-help/wiki/#editing-wiki-pages), ' +
        '[@WIKI/CREATE](/reference/sharpmush-help/wiki/#editing-wiki-pages), ' +
        '[wiki authoring commands](/reference/sharpmush-help/wiki/#editing-wiki-pages) and [@wiki](/reference/sharpmush-help/wiki/#wiki).'
    );
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
});

test('leaves the help-article block alone', () => {
  const block = '<!-- help-article\n{\n  "aliases": [\n    "@WIKI"\n  ]\n}\n-->\n# Wiki\n';
  assert.equal(convertInternalLinks(block), block);
});

test('a topic on a page with no help-article block links to its heading there', () => {
  const pages = { 'layout-functions': '# themes()\n\nText.\n\n# tone()\n\nMore.\n' };
  useLinkData({ mappings: {}, anchors: topicAnchors(pages), lookups: helpLookups(pages) });
  try {
    assert.equal(convertInternalLinks('| [TONE()] |'), '| [TONE()](/reference/sharpmush-help/layout-functions/#tone) |');
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
});

test('a help link keeps a topic named "help ...", and leaves escaped brackets and Markdown links alone', () => {
  const pages = {
    'help-search': '<!-- help-article\n{"lookup": "help search"}\n-->\n# help search\n',
    sharpfunc: '# @@()\n# null()\n\nText.\n',
  };
  useLinkData({ mappings: {}, anchors: topicAnchors(pages), lookups: helpLookups(pages) });
  try {
    assert.equal(
      convertInternalLinks('See [help search], [NULL()], \\[Room\'s owner\\] and [Chat Cards](https://example.com/).'),
      'See [help search](/reference/sharpmush-help/help-search/#help-search), [NULL()](/reference/sharpmush-help/sharpfunc/), ' +
        '\\[Room\'s owner\\] and [Chat Cards](https://example.com/).'
    );
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
});

test('shows argument names written as tags as text', () => {
  assert.equal(
    escapeArgumentTags('A bar filled to *<value>*\'s share of *<maximum>*.<br>\nA *<title>* above *<body>*.'),
    'A bar filled to *&lt;value&gt;*\'s share of *&lt;maximum&gt;*.<br>\nA *&lt;title&gt;* above *&lt;body&gt;*.'
  );
});

test('keeps comments, styling and code as written', () => {
  const text = '<!-- help-article\n{}\n-->\n# box()\n\n`box(<body>)` and <b>bold</b>\n\n    > think box(<title>)\n\n```\n<body>\n```\n';
  assert.equal(escapeArgumentTags(text), text);
});

test('shows a line that opens with an argument name as text', () => {
  assert.equal(escapeArgumentTags('Intro.\n\n<title> opens the line.\n'), 'Intro.\n\n&lt;title&gt; opens the line.\n');
});

test('leaves a comment inside an HTML block alone', () => {
  const text = '<span>\n<!-- <title> -->\n<width>\n</span>\n';
  assert.equal(escapeArgumentTags(text), '<span>\n<!-- <title> -->\n&lt;width&gt;\n</span>\n');
});

test('leaves a quoted attribute value alone', () => {
  const text = '<span title="<width>">text</span>\n';
  assert.equal(escapeArgumentTags(text), text);
});

test('keeps blockquote prefixes on an HTML block', () => {
  assert.equal(escapeArgumentTags('> <span>\n> <width>\n> </span>\n'), '> <span>\n> &lt;width&gt;\n> </span>\n');
});

test('a See Also block is a labelled row of links, short topic names included', () => {
  const pages = { sharpcmd: '# go\n\nText.\n', substitutions: '# %\n\nText.\n', sharpflag: '# LINK_OK\n\nText.\n' };
  useLinkData({ lookups: helpLookups(pages), anchors: topicAnchors(pages) });
  try {
    const source = 'Text.\n\n::: seealso\n- [go]\n- [%]\n- [LINK_OK]\n- `[NO_TEL]`\n:::\n\nMore.';
    assert.equal(convertHelpContainers(convertInternalLinks(source)), [
      'Text.',
      '',
      '<nav class="help-see-also help-see-also-names" aria-label="See also">',
      '<span class="help-see-also-label">See Also</span>',
      '',
      '- [go](/reference/sharpmush-help/sharpcmd/#go)',
      '- [%](/reference/sharpmush-help/substitutions/)',
      '- [LINK_OK](/reference/sharpmush-help/sharpflag/#link_ok)',
      '- `[NO_TEL]`',
      '',
      '</nav>',
      '',
      '',
      'More.',
    ].join('\n'));
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
});

test('a See Also item that says more than a name stays a list, and code keeps its brackets', () => {
  useLinkData({ lookups: helpLookups({ pose: '# :\n\nText.\n' }) });
  try {
    const out = convertHelpContainers('::: seealso\n- `pose` (`[:]`): [:]\n:::');
    assert.match(out, /^<nav class="help-see-also" aria-label="See also">/);
    assert.match(out, /^- `pose` \(`\[:\]`\): \[:\]\(\/reference\/sharpmush-help\/pose\/#?\)$/m);
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
});

test('other containers become a block of their own, and fences in code stay as written', () => {
  const out = convertHelpContainers('::: center\nHi\n:::\n\n```\n::: seealso\n- [go]\n:::\n```');
  assert.equal(out, '<div class="help-container help-container-center">\n\nHi\n\n</div>\n\n\n```\n::: seealso\n- [go]\n:::\n```');
});

test('a bracketed name the game can look up links in prose, however short or whatever it names', () => {
  useLinkData({ lookups: helpLookups({ http: '# http\n\n## HTTP requests\n', sharpcmd: '# go\n' }) });
  try {
    assert.equal(
      convertInternalLinks('See [http], [go] and [nameq(total)].'),
      'See [http](/reference/sharpmush-help/http/#http), [go](/reference/sharpmush-help/sharpcmd/#go) and [nameq(total)].'
    );
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
});

test('a collection of topics becomes one page per topic, named as the engine names topic files', () => {
  const pages = {
    sharpmedia: '# HTML\n\nTags.\n\n# image()\n\nA picture.\n\n## Example\n\n```\n# not a topic\n```\n\n# @sockset\n# @sockset/list\n\nSet.\n',
    'tagwrap-function': '<!-- help-article\n{"lookup": "tagwrap()"}\n-->\n# tagwrap()\n\n# other\n',
    html: '# html\n',
  };
  const { pages: split, indexes } = splitTopics(pages);
  assert.deepEqual(Object.keys(split).sort(), ['html', 'html-2', 'image-function', 'sockset-command', 'tagwrap-function']);
  assert.equal(split['image-function'], '# image()\n\nA picture.\n\n## Example\n\n```\n# not a topic\n```\n');
  assert.deepEqual(indexes.sharpmedia, [
    { names: ['HTML'], page: 'html-2', id: 'html' },
    { names: ['image()'], page: 'image-function', id: 'image' },
    { names: ['@sockset', '@sockset/list'], page: 'sockset-command', id: 'sockset' },
  ]);
});

test('a topic whose name is punctuation, or taken, spells it out', () => {
  const taken = new Set(['help', 'attrib_set-function']);
  assert.equal(topicPageName('@@', taken), 'at-command');
  assert.equal(topicPageName('}', taken), 'close-brace');
  assert.equal(topicPageName('+help', taken), 'plus-help');
  assert.equal(topicPageName('attrib_set#()', taken), 'attrib_set-hash-function');
  assert.equal(topicPageName('@config attribs', taken), 'config-attribs-command');
});

test('a link to a topic of a split collection goes to its own page, and the index keeps old ids', () => {
  const { pages, indexes } = splitTopics({ sharpfunc: '# abs()\n\nText.\n\n# mid()\n# midstr()\n\nMore.\n' });
  useLinkData({ anchors: topicAnchors(pages), lookups: helpLookups(pages) });
  try {
    assert.equal(convertInternalLinks('[MIDSTR()]'), '[MIDSTR()](/reference/sharpmush-help/mid-function/#mid)');
  } finally {
    useLinkData({ mappings: {}, anchors: {}, lookups: {} });
  }
  const index = topicIndexPage('Functions', indexes.sharpfunc);
  assert.match(index, /^title: "Functions"$/m);
  assert.match(index, /<a class="help-topic-moved" id="mid" href="\/reference\/sharpmush-help\/mid-function\/">mid\(\)<\/a> <span class="help-topic-aliases">\(also <a class="help-topic-moved" id="midstr" href="\/reference\/sharpmush-help\/mid-function\/"><code>midstr\(\)<\/code><\/a>\)<\/span>/);
});

test('a # line in code before the first topic is not a topic', () => {
  const { pages, indexes } = splitTopics({ sharpcode: '```\n# a comment\n```\n\n# A\n\nText.\n\n# B\n' });
  assert.deepEqual(indexes.sharpcode.map((entry) => [entry.names, entry.page, entry.id]), [[['A'], 'a', 'a'], [['B'], 'b', 'b']]);
  assert.equal(pages.a, '```\n# a comment\n```\n\n# A\n\nText.\n');
});

test('says under a declared article\'s title and its own sections which release introduced them', () => {
  const page = [
    '<!-- help-article',
    '{"corpus":"help","id":"channel-functions","lookup":"channel functions","aliases":[],',
    ' "sections":[{"id":"cowner","heading":"cowner()","lookup":"cowner()","since":"0.9.0"},',
    ' {"id":"cnew","heading":"cnew()","lookup":"cnew()","since":"unreleased"},',
    ' {"id":"notes","heading":"Notes","lookup":"channel notes"}]}',
    '-->',
    '## Channel functions',
    '',
    'Overview.',
    '',
    '### cowner()',
    '',
    '### cnew()',
    '',
    '```',
    '### cowner()',
    '```',
    '### Notes',
  ].join('\n');
  const out = addSinceLines(page);
  assert.match(out, /### cowner\(\)\n\n<p class="help-since">Since SharpMUSH 0\.9\.0<\/p>\n/);
  assert.match(out, /### cnew\(\)\n\n<p class="help-since">Unreleased: in the next SharpMUSH release<\/p>/);
  assert.equal(out.match(/help-since/g).length, 2, 'the title has no release of its own, nor Notes, nor code');
  assert.match(addSinceLines(page.replace('"aliases":[],', '"since":"1.0.3","aliases":[],')),
    /## Channel functions\n\n<p class="help-since">Since SharpMUSH 1\.0\.3<\/p>\n/);
});

test('turns the since line under a topic without a block into the line the site shows', () => {
  assert.equal(addSinceLines('## wsjson()\n<!-- since: 1.0.3 -->\n`wsjson(<json>)`\n'),
    '## wsjson()\n\n<p class="help-since">Since SharpMUSH 1.0.3</p>\n\n`wsjson(<json>)`\n');
  assert.equal(addSinceLines('```\n<!-- since: 1.0.3 -->\n```\n'), '```\n<!-- since: 1.0.3 -->\n```\n');
});
