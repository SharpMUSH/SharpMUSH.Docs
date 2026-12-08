---
title: "Unicode"
description: "SharpMUSH documentation for Unicode"
sidebar:
  hidden: true
---

## Unicode

SharpMUSH text is Unicode: strings are UTF-16 inside the server, and network text supports UTF-8. A client that is not sent UTF-8 gets each character it cannot show as the nearest one it can; see [CHARSET](/reference/sharpmush-help/charset/#charset) and [@ascii](/reference/sharpmush-help/ascii-command/#ascii).

A column, a character and a code unit are not always the same. [STRLEN()](/reference/sharpmush-help/strlen-function/#strlen) and [DISPLAYWIDTH()](/reference/sharpmush-help/displaywidth-function/#displaywidth) count terminal columns, so a wide CJK character counts as two and a combining accent as none. [GRAPHEMECOUNT()](/reference/sharpmush-help/graphemecount-function/#graphemecount) and [GRAPHEMES()](/reference/sharpmush-help/graphemes-function/#graphemes) work on whole grapheme clusters, such as a letter with its accent or a joined emoji.

[ACCENT()](/reference/sharpmush-help/accent-function/#accent) and [STRIPACCENTS()](/reference/sharpmush-help/stripaccents-function/#stripaccents) add and remove accents, and the NOACCENTS flag strips them for older clients. See also [internationalization](/reference/sharpmush-help/internationalization/#internationalization).
