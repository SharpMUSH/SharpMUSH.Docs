import assert from 'node:assert/strict';
import test from 'node:test';
import { matchedDelimiters, sharpBracketColours } from '../src/syntax/sharp-brackets.js';

const pairs = (text) => matchedDelimiters(text).map(({ offset, depth }) => `${text[offset]}${depth}`).join(' ');

test('a call and its closing parenthesis share a depth', () => {
  assert.equal(pairs('> think add(1,mul(2,3))'), '(0 (1 )1 )0');
});

test('brackets and braces count towards the same depth', () => {
  assert.equal(pairs('@pemit %#=[u(me/x,{a;b})]'), '[0 (1 {2 }2 )1 ]0');
});

test('escapes, patterns, comments and parentheses without a function name are not delimiters', () => {
  assert.equal(pairs('> say \\(owned by [name(%#)]\\)'), '[0 (1 )1 ]0');
  assert.equal(pairs('&CMD me=$+hi [x]:@pemit %#={a;b};@@ (no)'), '{0 }0');
  assert.equal(pairs('> say (hello)'), '');
});

test('a comment runs to the end of its command', () => {
  assert.equal(pairs('&CMD me=$hi:@@ add(1,2);think add(3,4)'), '(0 )0');
  assert.equal(pairs('> @@ note; add(1,2)'), '');
  assert.equal(pairs('&CMD me=$hi:@@ note \\; add(1,2);think add(3,4)'), '(0 )0');
  assert.equal(pairs('&CMD me=$hi:@@ {a;b(1)};think add(3,4)'), '(0 )0');
  assert.equal(pairs('\t$[x]:think [add(1,2)]'), '[0 (1 )1 ]0');
});

test('the transformer paints each delimiter as its own token and leaves output lines alone', () => {
  const token = (content, offset) => ({ content, offset, color: '#ccc' });
  const lines = [
    [token('> say ', 0), token('add', 6), token('(1,2))', 9)],
    [token('You say, "(3)"', 0)],
  ];
  const painted = sharpBracketColours().tokens.call({ options: { lang: 'sharp', theme: 'github-dark' } }, lines);

  assert.deepEqual(painted[0].map((t) => t.content), ['> say ', 'add', '(', '1,2', ')', ')']);
  assert.equal(painted[0][2].color, painted[0][4].color);
  assert.equal(painted[0][5].color, '#ccc');
  assert.deepEqual(painted[1], lines[1]);
});
