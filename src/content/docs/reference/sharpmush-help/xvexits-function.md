---
title: "xvexits()"
description: "SharpMUSH documentation for xvexits()"
sidebar:
  hidden: true
---

## xvexits()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`xexits(<room>, <start>, <count>)`<br>
`xvexits(<room>, <start>, <count>)`

  xexits() fetches `<count>` or fewer exit dbrefs from `<room>` starting at position `<start>`. It is useful when the number of exits in a container causes lexits() to exceed the buffer limit.

  It is equivalent to extract(lexits(`<room>`), `<start>`, `<count>`)

  xvexits() is identical, but follows the restrictions of lvexits().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NVEXITS()](/reference/sharpmush-help/nvexits-function/#nvexits)
- [LEXITS()](/reference/sharpmush-help/lexits-function/#lexits)
- [LVEXITS()](/reference/sharpmush-help/lvexits-function/#lvexits)

</nav>

