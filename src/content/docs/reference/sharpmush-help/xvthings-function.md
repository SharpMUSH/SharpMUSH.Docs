---
title: "xvthings()"
description: "SharpMUSH documentation for xvthings()"
sidebar:
  hidden: true
---

## xvthings()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`xthings(<object>, <start>, <count>)`<br>
`xvthings(<object>, <start>, <count>)`

  xthings() fetches `<count>` or fewer non-player dbrefs from `<object>`'s contents starting at position `<start>`. It is useful when the number of things in a container causes lthings() to exceed the buffer limit. It is equivalent to:

`extract(lthings(<object>), <start>, <count>)`

  xvthings() is identical, except it follows the restrictions of lvthings().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NVTHINGS()](/reference/sharpmush-help/nvthings-function/#nvthings)
- [LTHINGS()](/reference/sharpmush-help/lthings-function/#lthings)
- [LVTHINGS()](/reference/sharpmush-help/lvthings-function/#lvthings)
- [XVPLAYERS()](/reference/sharpmush-help/xvplayers-function/#xvplayers)
- [XVEXITS()](/reference/sharpmush-help/xvexits-function/#xvexits)

</nav>

