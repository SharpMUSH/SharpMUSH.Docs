---
title: "xor()"
description: "SharpMUSH documentation for xor()"
sidebar:
  hidden: true
---

## xor()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`xor(<boolean1>[, <boolean2>, ... , <booleanN>])`

  Takes one or more booleans and returns a 1 if one, and only one, of the inputs is equivalent to true(1).

  With the `mux_logic` @config option on, xor() is TinyMUX's and RhostMUSH's: each argument is tested by its leading signed integer, and the answer is 1 when an odd number of them are true, so `xor(1,1,1)` is 1. See [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [AND()](/reference/sharpmush-help/and-function/#and)
- [OR()](/reference/sharpmush-help/or-function/#or)
- [NOT()](/reference/sharpmush-help/not-function/#not)
- [NOR()](/reference/sharpmush-help/nor-function/#nor)
- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)
- [CAND()](/reference/sharpmush-help/and-function/#and)
- [land()](/reference/sharpmush-help/land-function/#land)
- [NCOR()](/reference/sharpmush-help/nor-function/#nor)

</nav>

