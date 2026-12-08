#!/usr/bin/env node

// Writes SharpMUSH's changelog, which the help-export branch carries, as the site's changelog page. The page is
// committed with the help, so Sharpie's docs index and anyone browsing the repository read it too.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { escapeArgumentTags } from './convert-docs.js';

const __filename = fileURLToPath(import.meta.url);
const root = path.join(path.dirname(__filename), '..');

const SOURCE = path.join(root, 'SharpMUSH-help', 'CHANGELOG.md');
const TARGET = path.join(root, 'src', 'content', 'docs', 'reference', 'changelog.md');
const REPOSITORY = 'https://github.com/SharpMUSH/SharpMUSH/blob/main/';

const FRONTMATTER = `---
title: "Changelog"
description: "SharpMUSH's releases, newest first: what each one added, changed, removed and fixed, and what is on main but not released yet."
---

<!-- Written by scripts/convert-changelog.js from SharpMUSH's CHANGELOG.md. Edit it there. -->
`;

// The changelog as a page: its own "# Changelog" heading gives way to the page title, a link into the
// SharpMUSH repository, such as docs/DOCKERHUB_SETUP.md, points at the file on GitHub, and an argument written
// as a tag outside code, such as <name>, is shown instead of read as HTML.
export function changelogPage(markdown) {
  const body = linkIntoRepository(escapeArgumentTags(markdown.replace(/\r\n/g, '\n')))
    .replace(/^# .*\n+/, '');
  return `${FRONTMATTER}\n${body.trimEnd()}\n`;
}

const isRelative = (url) => url.length > 0 && !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(url);

// Prefixes the repository's address to the destination of each link and link definition that names a file
// in it. Only the Markdown parser's link nodes are touched, so a link written in code stays as written.
export function linkIntoRepository(content) {
  const edits = [];
  const visit = (node) => {
    if ((node.type === 'link' || node.type === 'definition') && isRelative(node.url)) {
      const start = node.position.start.offset;
      const source = content.slice(start, node.position.end.offset);
      const marker = node.type === 'link' ? '](' : ']:';
      const at = source.lastIndexOf(marker);
      const destination = at < 0 ? -1 : source.slice(at + marker.length).search(/\S/) + at + marker.length;
      const offset = destination >= at + marker.length && source[destination] === '<' ? destination + 1 : destination;
      if (offset >= 0 && source.startsWith(node.url, offset)) edits.push(start + offset);
    }
    node.children?.forEach(visit);
  };
  visit(fromMarkdown(content));
  return edits.reverse().reduce((text, at) => text.slice(0, at) + REPOSITORY + text.slice(at), content);
}

async function convertChangelog(source = SOURCE) {
  let markdown;
  try {
    markdown = await fs.readFile(source, 'utf-8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    console.log(`No changelog at ${path.relative(root, source)}; keeping the changelog page as it is.`);
    return;
  }

  await fs.writeFile(TARGET, changelogPage(markdown), 'utf-8');
  console.log(`✓ Wrote ${path.relative(root, TARGET)} from ${path.relative(root, source)}`);
}

if (process.argv[1] === __filename) {
  convertChangelog(process.argv[2]).catch((error) => {
    console.error('❌ Converting the changelog failed:', error.message);
    process.exit(1);
  });
}
