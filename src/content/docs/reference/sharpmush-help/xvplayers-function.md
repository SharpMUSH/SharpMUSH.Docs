---
title: "xvplayers()"
description: "SharpMUSH documentation for xvplayers()"
sidebar:
  hidden: true
---

## xvplayers()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`xplayers(<object>, <start>, <count>)`<br>
`xvplayers(<object>, <start>, <count>)`

  xplayers() fetches `<count>` or fewer player dbrefs from `<object>`'s contents starting at position `<start>`. It is useful when the number of players in a container causes lplayers() to exceed the buffer limit. It is equivalent to

`extract(lplayers(<object>), <start>, <count>)`

  xvplayers() is identical, but follows the restrictions of lvplayers().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NVPLAYERS()](/reference/sharpmush-help/nvplayers-function/#nvplayers)
- [LPLAYERS()](/reference/sharpmush-help/lplayers-function/#lplayers)
- [LVPLAYERS()](/reference/sharpmush-help/lvplayers-function/#lvplayers)
- [XVTHINGS()](/reference/sharpmush-help/xvthings-function/#xvthings)
- [XVEXITS()](/reference/sharpmush-help/xvexits-function/#xvexits)

</nav>

