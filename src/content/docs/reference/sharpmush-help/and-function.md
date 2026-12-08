---
title: "and()"
description: "SharpMUSH documentation for and()"
sidebar:
  hidden: true
---

## and()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`and(<boolean1>[, <boolean2>, ... , <booleanN>])`<br>
`cand(<boolean1>[, <boolean2>, ... , <booleanN>])`

  These functions take any number of boolean values, and return 1 if all are true, and 0 otherwise. and() will always evaluate all its arguments (including side effects), while cand() stops evaluation after the first false argument.

  Prefer cand(): it skips work the answer no longer needs, and a later argument can rely on the earlier ones being true. Use and() only when every argument has a side effect that must run.

  As in TinyMUX, a single argument is tested on its own: `and(1)` is 1. With the `mux_logic` @config option on, each argument is tested by its leading signed integer, as TinyMUX and RhostMUSH do, so `and(1,abc)` is 0. See [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [NAND()](/reference/sharpmush-help/nand-function/#nand)
- [OR()](/reference/sharpmush-help/or-function/#or)
- [XOR()](/reference/sharpmush-help/xor-function/#xor)
- [NOT()](/reference/sharpmush-help/not-function/#not)
- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)
- [ANDBOOL()](/reference/sharpmush-help/andbool-function/#andbool)

</nav>

