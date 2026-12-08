---
title: "findable()"
description: "SharpMUSH documentation for findable()"
sidebar:
  hidden: true
---

## findable()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`findable(<object>, <victim>)`

  This function returns 1 if `<object>` can locate `<victim>`, or 0 if it cannot. If `<object>` or `<victim>` cannot be matched, it returns #-1 ARG1 NOT FOUND or #-1 ARG2 NOT FOUND, and an `<attribute>` that is not a valid name returns #-1 BAD ATTR NAME. You must control `<object>` or `<victim>`, or be See_All; otherwise it returns #-1 PERMISSION DENIED.

  The object executing the function needs to be see_all or control either `<object>` or `<victim>`.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [locate()](/reference/sharpmush-help/locate-function/#locate)
- [LOC()](/reference/sharpmush-help/loc-function/#loc)
- [NEARBY()](/reference/sharpmush-help/nearby-function/#nearby)

</nav>

