---
title: "cosh(), sinh() and tanh()"
description: "SharpMUSH documentation for cosh(), sinh() and tanh()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "cosh-function",
  "lookup": "cosh()",
  "since": "0.9.0",
  "aliases": [
    "cosh",
    "sinh()",
    "sinh",
    "tanh()",
    "tanh"
  ],
  "sections": []
}
-->
## cosh(), sinh() and tanh()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`cosh(<number>[, <angle type>])`<br>
`sinh(<number>[, <angle type>])`<br>
`tanh(<number>[, <angle type>])`

These return the hyperbolic cosine, sine and tangent of `<number>`, read in the given angle type, or radians by default. See [angles](/reference/sharpmush-help/angles/#angles) for the angle types.

These functions come from RhostMUSH.

```sharp
> think cosh(0) [sinh(0)] [tanh(0)]
1 0 0
> think cosh(1)
1.5430806348152437
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [cos()](/reference/sharpmush-help/cos-function/#cos)
- [sin()](/reference/sharpmush-help/sin-function/#sin)
- [tan()](/reference/sharpmush-help/tan-function/#tan)

</nav>

