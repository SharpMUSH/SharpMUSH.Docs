---
title: "alphamin()"
description: "SharpMUSH documentation for alphamin()"
sidebar:
  hidden: true
---

## alphamin()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`alphamin(<word>[, ... , <wordN>])`

  Takes any number of `<word>` arguments, and returns the one which is lexicographically smallest. That is, the word that would be first in alphabetical order.

  This is equivalent to first(sort(`<word>` ... `<wordN>`,a)).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ALPHAMAX()](/reference/sharpmush-help/alphamax-function/#alphamax)
- [MIN()](/reference/sharpmush-help/min-function/#min)

</nav>

