---
title: "distribute()"
description: "SharpMUSH documentation for distribute()"
sidebar:
  hidden: true
---

## distribute()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`distribute(<points>, <bins>[, <osep>])`

  Shares `<points>` out at random among `<bins>` bins, each point going to any bin with the same chance, and returns how many points each bin got. `<points>` may be 0 to 1,000,000 and `<bins>` 1 to 2,000. `<osep>` separates the counts and defaults to a space.

  Examples:
```sharp
think distribute(10, 1)
10
think distribute(0, 3, |)
0|0|0
think distribute(100, 4)
27 22 26 25
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CHOOSE()](/reference/sharpmush-help/choose-function/#choose)
- [DIE()](/reference/sharpmush-help/die-function/#die)
- [LRAND()](/reference/sharpmush-help/lrand-function/#lrand)

</nav>

