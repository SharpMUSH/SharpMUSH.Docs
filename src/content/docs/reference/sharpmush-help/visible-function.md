---
title: "visible()"
description: "SharpMUSH documentation for visible()"
sidebar:
  hidden: true
---

## visible()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`visible(<object>, <victim>[/<attribute>])`

  If no attribute name is provided, this function returns 1 if `<object>` can examine `<victim>` (see [examine](/reference/sharpmush-help/examine/#examine)), or 0, if it cannot. If an attribute name is given, the function returns 1 if `<object>` can see the attribute `<attribute>` on `<victim>`, or 0, if it cannot.

  If `<attribute>` does not exist, the function returns 0. If `<object>` or `<victim>` cannot be found, it returns a #-1 error.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CONTROLS()](/reference/sharpmush-help/controls-function/#controls)
- [VISUAL](/reference/sharpmush-help/visual/#visual)
- [HASATTRPVAL()](/reference/sharpmush-help/hasattr-function/#hasattr)
- [XGET()](/reference/sharpmush-help/get-function/#get)

</nav>

