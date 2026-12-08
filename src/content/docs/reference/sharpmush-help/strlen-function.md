---
title: "strlen()"
description: "SharpMUSH documentation for strlen()"
sidebar:
  hidden: true
---

## strlen()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strlen(<string>[, <count controls>])`

  Returns terminal display columns, ignoring markup. Wide CJK characters count as two columns and combining marks add no columns. Use [GRAPHEMECOUNT()](/reference/sharpmush-help/graphemecount-function/#graphemecount) to count whole grapheme clusters.

  By default each control character, such as a tab (`%t`) or a newline (`%r`), counts as one, as it does in PennMUSH. If `<count controls>` is false, control characters count as zero, because they take up no columns. That matches [DISPLAYWIDTH()](/reference/sharpmush-help/displaywidth-function/#displaywidth). If `<count controls>` is true or omitted, the default applies.

  Examples:
```sharp
say strlen(foobar)
You say, "6"
say strlen(a%tb)
You say, "3"
say strlen(a%tb,0)
You say, "2"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WORDS()](/reference/sharpmush-help/words-function/#words)
- [STRFIRSTOF()](/reference/sharpmush-help/strfirstof-function/#strfirstof)
- [STRLENRAW()](/reference/sharpmush-help/strlenraw-function/#strlenraw)

</nav>

