---
title: "or()"
description: "SharpMUSH documentation for or()"
sidebar:
  hidden: true
---

## or()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`or(<boolean1>[, <boolean2>, ... , <booleanN>])`<br>
`cor(<boolean1>[, <boolean2>, ... , <booleanN>])`

  These functions take a number of boolean values, and return 1 if any of them are true, and 0 if all are false. or() always evaluates all of its arguments, while cor() stops evaluating as soon as one is true.

  Prefer cor(): it skips work the answer no longer needs. Use or() only when every argument has a side effect that must run.

  As in TinyMUX, a single argument is tested on its own: `or(0)` is 0. With the `mux_logic` @config option on, each argument is tested by its leading signed integer, as TinyMUX and RhostMUSH do, so `or(0,abc)` is 0. See [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [AND()](/reference/sharpmush-help/and-function/#and)
- [NOR()](/reference/sharpmush-help/nor-function/#nor)
- [FIRSTOF()](/reference/sharpmush-help/firstof-function/#firstof)
- [ALLOF()](/reference/sharpmush-help/allof-function/#allof)
- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)
- [ANDBOOL()](/reference/sharpmush-help/andbool-function/#andbool)

</nav>

