// Colours each matched (), [] and {} pair of a `sharp` block by its nesting depth, as the game's
// help and @examine do: a call's ( and its ) share a colour, cycling through three.
//
// The code is read as the game's help reads it. Each line is read on its own, as the game reads
// each command. A ( counts only straight after a function name. An escaped \( or \[ is text. Once
// a block has a "> " prompt line, the lines without one are the game's output and are left alone.
// A $-command or ^-listen pattern (up to its first unescaped colon) is a pattern, not code, and
// @@ starts a comment that runs to the end of its command.

const depthColours = {
  dark: ['#FFD700', '#DA70D6', '#179FFF'],
  light: ['#B8860B', '#A626A4', '#0070C1'],
};

const closerOf = { '(': ')', '[': ']', '{': '}' };
const nameCharacter = /[A-Za-z0-9_~@`]/;

/** Where the code of a line starts: after its "> " prompt, or 0. */
function codeStart(text) {
  const prompt = /^\s*> /.exec(text);
  return prompt ? prompt[0].length : 0;
}

/** Where the code after a $-command or ^-listen pattern starts, or `from` when there is no pattern. */
function afterPattern(text, from) {
  const attribute = /^\s*&[^\s=]+[^=]*=\s*/.exec(text.slice(from));
  let at = attribute ? from + attribute[0].length : from;
  while (text[at] === ' ') at++;
  if (text[at] !== '$' && text[at] !== '^') {
    return from;
  }
  for (at++; at < text.length; at++) {
    if (text[at] === '\\') at++;
    else if (text[at] === ':') return at + 1;
  }
  return from;
}

/**
 * The matched delimiters of one line of code, as `{ offset, depth }`: an opener and its closer share
 * a depth. Nothing in a comment, an escape or a pattern is a delimiter.
 */
export function matchedDelimiters(text) {
  const stack = [];
  const found = [];
  let commentUntilSemicolon = false;
  for (let at = afterPattern(text, codeStart(text)); at < text.length; at++) {
    const character = text[at];
    if (commentUntilSemicolon) {
      if (character === ';' && stack.length === 0) commentUntilSemicolon = false;
      continue;
    }
    if (character === '\\') {
      at++;
      continue;
    }
    if (character === '@' && text[at + 1] === '@' && /(^|[\s;])$/.test(text.slice(0, at))) {
      commentUntilSemicolon = true;
      continue;
    }
    if (character in closerOf) {
      const counted = character !== '(' || nameCharacter.test(text[at - 1] ?? '');
      stack.push({ offset: counted ? at : -1, closer: closerOf[character] });
      continue;
    }
    if (stack.length > 0 && stack[stack.length - 1].closer === character) {
      const open = stack.pop();
      if (open.offset >= 0) {
        const depth = stack.filter((outer) => outer.offset >= 0).length;
        found.push({ offset: open.offset, depth }, { offset: at, depth });
      }
    }
  }
  return found.sort((left, right) => left.offset - right.offset);
}

/** `line`'s tokens, split so that each delimiter in `colours` (offset to colour) is a token of its own in that colour. */
function paint(line, colours) {
  const painted = [];
  let lineOffset = 0;
  for (const token of line) {
    let from = 0;
    for (let at = 0; at < token.content.length; at++) {
      const colour = colours.get(lineOffset + at);
      if (colour === undefined) continue;
      if (at > from) painted.push({ ...token, content: token.content.slice(from, at), offset: token.offset + from });
      painted.push({ ...token, content: token.content[at], offset: token.offset + at, color: colour });
      from = at + 1;
    }
    if (from < token.content.length) {
      painted.push(from === 0 ? token : { ...token, content: token.content.slice(from), offset: token.offset + from });
    }
    lineOffset += token.content.length;
  }
  return painted;
}

/** A Shiki transformer, for Expressive Code's `tokens` hook. */
export function sharpBracketColours() {
  return {
    name: 'sharp-bracket-colours',
    tokens(lines) {
      if (this.options.lang !== 'sharp') {
        return;
      }
      const palette = /light/i.test(String(this.options.theme ?? '')) ? depthColours.light : depthColours.dark;
      let session = false;
      return lines.map((line) => {
        const text = line.map((token) => token.content).join('');
        const prompt = codeStart(text) > 0;
        session ||= prompt;
        if (session && !prompt) {
          return line;
        }
        const colours = new Map(
          matchedDelimiters(text).map(({ offset, depth }) => [offset, palette[depth % palette.length]]),
        );
        return colours.size === 0 ? line : paint(line, colours);
      });
    },
  };
}
