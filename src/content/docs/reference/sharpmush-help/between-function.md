---
title: "between()"
description: "SharpMUSH documentation for between()"
sidebar:
  hidden: true
---

## between()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`between(<low>, <high>, <value>[, <inclusive>])`

  Returns 1 if `<value>` lies between `<low>` and `<high>`, and 0 if it does not. The numbers may have decimals. Both ends are left out of the range unless `<inclusive>` is true.

  Examples:
```sharp
think between(1, 10, 5)
1
think between(1, 10, 10)
0
think between(1, 10, 10, 1)
1
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [BOUND()](/reference/sharpmush-help/bound-function/#bound)
- [GT()](/reference/sharpmush-help/gt-function/#gt)
- [LT()](/reference/sharpmush-help/lt-function/#lt)

</nav>

