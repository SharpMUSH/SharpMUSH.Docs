---
title: "vunit()"
description: "SharpMUSH documentation for vunit()"
sidebar:
  hidden: true
---

## vunit()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`vunit(<vector>[, <delimiter>])`

  Returns the unit vector (a vector of magnitude 1), which points in the same direction as the given vector.

  > think vunit(2 0 0)<br>
  1 0 0<br>
  > think vmul(vunit(5 6 7), vmag(5 6 7))<br>
  5 6 7


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Vector functions](/reference/sharpmush-help/vector-functions/#vector-functions)

</nav>

