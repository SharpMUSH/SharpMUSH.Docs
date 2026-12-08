---
title: "alphamax()"
description: "SharpMUSH documentation for alphamax()"
sidebar:
  hidden: true
---

## alphamax()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`alphamax(<word>[, ... , <wordN>])`

  Takes any number of `<word>` arguments, and returns the one which is lexicographically biggest. That is, the `<word>` would be last in alphabetical order.

  This is equivalent to ```last(sort(`<word>` ... `<wordN>`,a))```.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ALPHAMIN()](/reference/sharpmush-help/alphamin-function/#alphamin)
- [MAX()](/reference/sharpmush-help/max-function/#max)

</nav>

