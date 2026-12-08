---
title: "reswitch()"
description: "SharpMUSH documentation for reswitch()"
sidebar:
  hidden: true
---

## reswitch()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`reswitch(<str>, <re1>, <list1>[, ... , <reN>, <listN>][, <default>])`<br>
`reswitchall(<str>, <re1>, <list1>[, ... , <reN>, <listN>][, <default>])`<br>
`reswitchi(<str>, <re1>, <list1>[, ... , <reN>, <listN>][, <default>])`<br>
`reswitchalli(<str>, <re1>, <list1>[, ... , <reN>, <listN>][, <default>])`

  These functions are just like switch() except they compare `<string>` against a series of regular expressions, not wildcard patterns.

  reswitch() and reswitchall() are case-sensitive.

  reswitch() and reswitchi() return the `<list>` which corresponds to the first matched `<re>`, while reswitchall() and reswitchalli() return the `<list>`s corresponding to all matched `<re>`s. If no `<re>`s match, all four functions return `<default>`.

  In the `<list>` that is evaluated, or the `<default>`, "#$" stands for `<str>`, as it does in switch(). You can also use $N in `<list>` to refer to the Nth subpattern which matched in `<re>`, with $0 being the entire matching string. Use $`<name>` (the '<>' are literal) to refer to named subpatterns.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [switch()](/reference/sharpmush-help/switch-function/#switch)
- [regmatch()](/reference/sharpmush-help/regmatch-function/#regmatch)
- [REGEDIT()](/reference/sharpmush-help/regedit-function/#regedit)
- [regexp](/reference/sharpmush-help/regexp/#regular-expressions)

</nav>

