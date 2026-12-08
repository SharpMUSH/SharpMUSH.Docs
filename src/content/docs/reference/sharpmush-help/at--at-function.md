---
title: "@@()"
description: "SharpMUSH documentation for @@()"
sidebar:
  hidden: true
---

## @@()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@@(<expression>)`<br>
`null(<expression>[, ... , <expression>])`

  The @@() function does nothing and returns nothing. It does not evaluate its argument. It could be used for commenting, perhaps.

  The null() function is similar, but does evaluate its argument(s), so side-effects can occur within a null(). Useful for eating the output of functions when you don't use that output.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@@](/reference/sharpmush-help/at-command/)

</nav>

