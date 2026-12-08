---
title: "nor()"
description: "SharpMUSH documentation for nor()"
sidebar:
  hidden: true
---

## nor()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`nor(<boolean1>[, ... , <booleanN>])`<br>
`ncor(<boolean1>[, ... , <booleanN>])`

  These functions return 1 if all their arguments are false, and 0 if any are true. nor() always evaluates all arguments, while ncor() stops evaluating after the first true value.

  Equivalent to not(or()) and not(cor()), but more efficient.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [AND()](/reference/sharpmush-help/and-function/#and)
- [OR()](/reference/sharpmush-help/or-function/#or)
- [XOR()](/reference/sharpmush-help/xor-function/#xor)
- [NOT()](/reference/sharpmush-help/not-function/#not)
- [NAND()](/reference/sharpmush-help/nand-function/#nand)
- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)

</nav>

