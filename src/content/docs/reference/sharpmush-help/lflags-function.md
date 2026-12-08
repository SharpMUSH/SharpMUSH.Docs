---
title: "lflags()"
description: "SharpMUSH documentation for lflags()"
sidebar:
  hidden: true
---

## lflags()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lflags()`<br>
`lflags(<object>[/<attribute>])`

  With an argument, lflags() returns a space-separated list consisting of the names of all the flags attached to `<object>`, or `<object>`'s `<attribute>`.

  Given no arguments, this function returns a space-separated list of all flag names known to the server, as per @list/flags.

  Examples:
```sharp
@create Test
@set Test=no_command puppet
think flags(Test)
NO_COMMAND PUPPET
```

    > think flags(me/describe)<br>
    NO_COMMAND VISUAL


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FLAGS()](/reference/sharpmush-help/flags-function/#flags)
- [LIST()](/reference/sharpmush-help/list-function/#list)
- [ANDLFLAGS()](/reference/sharpmush-help/andflags-function/#andflags)
- [ORLFLAGS()](/reference/sharpmush-help/orflags-function/#orflags)

</nav>

