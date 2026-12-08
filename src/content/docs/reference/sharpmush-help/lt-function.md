---
title: "lt()"
description: "SharpMUSH documentation for lt()"
sidebar:
  hidden: true
---

## lt()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lt(<number1>, <number2>[, ... , <numberN>])`

  Takes two or more numbers, and returns 1 if and only if each number is less than the number after it, and 0 otherwise.

  Examples:
```sharp
th lt(1,2)
1
th lt(1,2,3)
1
th lt(1,3,2)
0
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LTE()](/reference/sharpmush-help/lte-function/#lte)
- [GT()](/reference/sharpmush-help/gt-function/#gt)
- [GTE()](/reference/sharpmush-help/gte-function/#gte)
- [LNUM()](/reference/sharpmush-help/lnum-function/#lnum)
- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)
- [BETWEEN()](/reference/sharpmush-help/between-function/#between)

</nav>

