---
title: "limath()"
description: "SharpMUSH documentation for limath()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "limath-function",
  "lookup": "limath()",
  "since": "0.9.0",
  "aliases": [
    "limath"
  ],
  "sections": []
}
-->
## limath()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`limath(<operation>, <list>[, <delimiter>])`

The integer form of [lmath()](/reference/sharpmush-help/lmath-function/#lmath): applies *&lt;operation&gt;* to every integer in *&lt;list&gt;*. Any item that is not an integer gives `#-1 ARGUMENTS MUST BE INTEGERS`, and an empty list gives 0. The arithmetic is 64-bit and wraps around when it overflows.

*&lt;operation&gt;* is one of:

- `add` or `sum`: the sum.
- `sub`: the first value minus the rest.
- `mul`: the product.
- `div`: the first value divided by each of the rest, dropping any fraction.
- `mod`: the remainder of the first value by each of the rest, with the sign of the divisor, as [mod()](/reference/sharpmush-help/mod-function/#mod) gives it.
- `min` and `max`: the smallest and largest value.
- `median`: the middle value; for an even count, the average of the two middle values, rounded down.

A zero divisor gives `#-1 DIVISION BY ZERO`, and any other operation `#-1 UNKNOWN OPERATION`.

This function comes from TinyMUX.

```sharp
> think limath(div, 100 3)
33
> think limath(median, 1 3 5 7)
4
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)
- [DIV()](/reference/sharpmush-help/div-function/#div)
- [MOD()](/reference/sharpmush-help/mod-function/#mod)
- [MEDIAN()](/reference/sharpmush-help/median-function/#median)

</nav>

