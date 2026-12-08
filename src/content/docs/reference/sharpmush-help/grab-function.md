---
title: "grab()"
description: "SharpMUSH documentation for grab()"
sidebar:
  hidden: true
---

## grab()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`grab(<list>, <pattern>[, <delimiter>])`<br>
`regrab(<list>, <regexp>[, <delimiter>[, <osep>]])`<br>
`regrabi(<list>, <regexp>[, <delimiter>])`

  These functions return the first word in `<list>` which matches the pattern. For grab(), `<pattern>` is a wildcard pattern ([WILDCARDS](/reference/sharpmush-help/wildcards/#wildcards)). For regrab() and regrabi(), the pattern is a regular expression. regrabi() is case-insensitive. `<delimiter>` defaults to a space.

  Basically, this is a much more efficient way to do:<br>
`elements(<list>, match(<list>, <pattern>[, <delimiter>])[, <delimiter>])`<br>
  or the regular expression variation thereof.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [GRABALL()](/reference/sharpmush-help/graball-function/#graball)
- [element()](/reference/sharpmush-help/element-function/#element)
- [EXTRACT()](/reference/sharpmush-help/extract-function/#extract)
- [ELEMENTS()](/reference/sharpmush-help/elements-function/#elements)
- [regmatch()](/reference/sharpmush-help/regmatch-function/#regmatch)

</nav>

