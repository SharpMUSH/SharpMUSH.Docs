---
title: "atan()"
description: "SharpMUSH documentation for atan()"
sidebar:
  hidden: true
---

## atan()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`atan(<tangent>[, <angle type>])`<br>
`atan2(<number1>, <number2>[, <angle type>])`

  Returns the angle with the given `<tangent>` (arc-tangent), with the angle expressed in the given `<angle type>`, or radians by default.

  atan2(x, y) is like atan(fdiv(x, y)), except y can be 0, and the signs of both arguments are used in determining the sign of the result. It is useful in converting between cartesian and polar coordinates.

  See [angles](/reference/sharpmush-help/angles/#angles) for more on the angle type.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ACOS()](/reference/sharpmush-help/acos-function/#acos)
- [ASIN()](/reference/sharpmush-help/asin-function/#asin)
- [COS()](/reference/sharpmush-help/cos-function/#cos)
- [CTU()](/reference/sharpmush-help/ctu-function/#ctu)
- [SIN()](/reference/sharpmush-help/sin-function/#sin)
- [TAN()](/reference/sharpmush-help/tan-function/#tan)

</nav>

