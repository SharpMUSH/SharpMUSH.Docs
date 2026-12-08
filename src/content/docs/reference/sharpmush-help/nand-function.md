---
title: "nand()"
description: "SharpMUSH documentation for nand()"
sidebar:
  hidden: true
---

## nand()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`nand(<boolean1>[, ... , <booleanN>])`<br>
`ncand(<boolean1>[, ... , <booleanN>])`<br>
`cnand(<boolean1>[, ... , <booleanN>])`

  These functions return 1 if at least one of their arguments are false, and 0 if all are true. nand() always evaluates all of its arguments, while ncand() stops evaluating after the first false value. cnand() is a SharpMUSH spelling of ncand(), for code written against servers that name the cancelling form that way; PennMUSH has no cnand().

  Equivalent to not(and()) and not(cand()), but more efficient.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)
- [AND()](/reference/sharpmush-help/and-function/#and)
- [OR()](/reference/sharpmush-help/or-function/#or)
- [NOR()](/reference/sharpmush-help/nor-function/#nor)

</nav>

