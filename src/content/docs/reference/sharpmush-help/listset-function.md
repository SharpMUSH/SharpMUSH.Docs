---
title: "listset()"
description: "SharpMUSH documentation for listset()"
sidebar:
  hidden: true
---

## listset()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`listset(<list>,<position>,<replacement>[,<input delimiter>[,<output delimiter>]])`

  Replaces the item at the one-based position in a list. Delimiters default to a space; the output delimiter defaults to the input delimiter. For example, `listset(a b c,2,x)` returns `a x c`.

  List replacement uses `listset()`. `lset()` sets lock flags.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LREPLACE()](/reference/sharpmush-help/lreplace-function/#lreplace)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)

</nav>

