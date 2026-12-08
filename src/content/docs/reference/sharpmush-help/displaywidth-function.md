---
title: "displaywidth()"
description: "SharpMUSH documentation for displaywidth()"
sidebar:
  hidden: true
---

## displaywidth()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`displaywidth(<string>)`

  Returns the terminal columns occupied by the text, ignoring its markup. A wide CJK character occupies two columns. Combining marks add no columns; joined emoji are measured as whole clusters by MarkupString. Empty text returns 0. Control characters such as tabs and newlines occupy no columns. This is the same as `strlen(<string>,0)`; plain [STRLEN()](/reference/sharpmush-help/strlen-function/#strlen) also counts each control character as one.

  A display column differs from a Unicode scalar (one code point), a grapheme cluster (a base plus its combining marks, or a joined emoji sequence), and a UTF-16 code unit (the indexing unit used by the .NET string API). Use [GRAPHEMECOUNT()](/reference/sharpmush-help/graphemecount-function/#graphemecount) and [GRAPHEMES()](/reference/sharpmush-help/graphemes-function/#graphemes) for cluster operations. These functions do not normalize or repair text.

  Examples: `displaywidth(chr(30028))` returns `2`; `graphemecount(chr(30028))` returns `1`. `chr(30028)` is a wide CJK character.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRLEN()](/reference/sharpmush-help/strlen-function/#strlen)
- [GRAPHEMECOUNT()](/reference/sharpmush-help/graphemecount-function/#graphemecount)
- [GRAPHEMES()](/reference/sharpmush-help/graphemes-function/#graphemes)
- [PRINTF()](/reference/sharpmush-help/printf-function/#printf)

</nav>

