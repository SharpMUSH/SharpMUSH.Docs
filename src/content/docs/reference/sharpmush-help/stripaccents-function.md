---
title: "stripaccents()"
description: "SharpMUSH documentation for stripaccents()"
sidebar:
  hidden: true
---

## stripaccents()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`stripaccents(<string>[, <smart>])`

  Returns the string with accented characters converted to non-accented. As with the accent() function, this assumes the ISO 8859-1 character set.

 If the second argument is true, it does more a intelligent conversion that might result in one character being turned into several. When it's false, or not given, one character in the input string corresponds to one character in the result.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [accent()](/reference/sharpmush-help/accent-function/#accent)
- [@nameaccent](/reference/sharpmush-help/nameaccent-command/#nameaccent)
- [ACCNAME()](/reference/sharpmush-help/accname-function/#accname)
- [STRIPANSI()](/reference/sharpmush-help/stripansi-function/#stripansi)
- [RENDER()](/reference/sharpmush-help/render-function/#render)
- [CHARSET](/reference/sharpmush-help/charset/#charset)
- [STANDIN()](/reference/sharpmush-help/standin-function/#standin)

</nav>

