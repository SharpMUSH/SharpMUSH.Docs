---
title: "bound()"
description: "SharpMUSH documentation for bound()"
sidebar:
  hidden: true
---

## bound()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`bound(<number>, <lower bound>[, <higher bound>])`

  bound() returns `<number>` if it is between `<lower bound>` and `<higher bound>`. If it's lower than `<lower bound>`, `<lower bound>` is returned. If it's higher than `<higher bound>`, `<higher bound>` is returned.

  If you just want to know whether `<number>` is within the range of `<lower>` to `<higher>`, consider using lte(`<lower>`, `<number>`, `<higher>`) instead to get a boolean result.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ROUND()](/reference/sharpmush-help/round-function/#round)
- [TRUNC()](/reference/sharpmush-help/trunc-function/#trunc)

</nav>

