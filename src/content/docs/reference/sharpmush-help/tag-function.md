---
title: "tag()"
description: "SharpMUSH documentation for tag()"
sidebar:
  hidden: true
---

## tag()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`tag(<name>[, <param1>[, ... , <paramN>]])`

In PennMUSH this outputs an opening HTML/Pueblo tag. SharpMUSH's markup is a span over the text it applies to, so it has no tag without an end, and tag() returns `#-1 USE TAGWRAP INSTEAD`. Use [TAGWRAP()](/reference/sharpmush-help/tagwrap-function/#tagwrap).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ENDTAG()](/reference/sharpmush-help/endtag-function/#endtag)
- [TAGWRAP()](/reference/sharpmush-help/tagwrap-function/#tagwrap)
- [HTML()](/reference/sharpmush-help/html-function/#html)
- [STRIPANSI()](/reference/sharpmush-help/stripansi-function/#stripansi)

</nav>

