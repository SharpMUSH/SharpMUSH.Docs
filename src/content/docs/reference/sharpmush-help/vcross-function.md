---
title: "vcross()"
description: "SharpMUSH documentation for vcross()"
sidebar:
  hidden: true
---

## vcross()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`vcross(<vector1>, <vector2>[, <delimiter>[, <osep>]])`

  Returns the 3-dimensional vector that is the cross product of its 3-dimensional argument vectors. The cross product is defined as:

   x = Ay * Bz - By * Az<br>
   y = Az * Bx - Bz * Ax<br>
   z = Ax * By - Bx * Ay

  > think vcross(4 5 6, 7 8 9)<br>
  -3 6 -3


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Vector functions](/reference/sharpmush-help/vector-functions/#vector-functions)

</nav>

