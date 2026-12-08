---
title: "xvcon()"
description: "SharpMUSH documentation for xvcon()"
sidebar:
  hidden: true
---

## xvcon()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`xcon(<object>, <start>, <count>)`<br>
`xvcon(<object>, <start>, <count>)`

  xcon() fetches `<count>` or fewer item dbrefs from `<object>`'s contents starting at position `<start>`. It is useful when the number of objects in a container causes lcon() to exceed the buffer limit.

  It is equivalent to extract(lcon(`<object>`), `<start>`, `<count>`)

  xvcon() is identical, but follows the restrictions of lvcon().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NVCON()](/reference/sharpmush-help/nvcon-function/#nvcon)
- [LCON()](/reference/sharpmush-help/lcon-function/#lcon)
- [LVCON()](/reference/sharpmush-help/lvcon-function/#lvcon)

</nav>

