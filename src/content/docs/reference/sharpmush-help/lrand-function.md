---
title: "lrand()"
description: "SharpMUSH documentation for lrand()"
sidebar:
  hidden: true
---

## lrand()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lrand(<low>, <high>, <count>[, <osep>])`

  Returns `<count>` random whole numbers from `<low>` to `<high>`, both included, separated by `<osep>` (a space by default). At most 8,000 numbers are returned. The result is empty when `<count>` is less than 1 or `<low>` is greater than `<high>`.

  Examples:
```sharp
think lrand(1, 6, 3)
4 1 6
think lrand(5, 5, 3, |)
5|5|5
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DIE()](/reference/sharpmush-help/die-function/#die)
- [RAND()](/reference/sharpmush-help/rand-function/#rand)
- [DISTRIBUTE()](/reference/sharpmush-help/distribute-function/#distribute)

</nav>

