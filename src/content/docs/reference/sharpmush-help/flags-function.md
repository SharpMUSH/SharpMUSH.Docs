---
title: "flags()"
description: "SharpMUSH documentation for flags()"
sidebar:
  hidden: true
---

## flags()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`flags()`<br>
`flags([<object>[/<attribute>]])`

  With no arguments, flags() returns a string consisting of the flag letters for each flag on the MUSH. Note that some flags have no letter, and mutlple flags may have the same letter (and so will appear multiple times).

  If an `<object>` is given, flags() returns 'P', 'T', 'R' or 'E', depending on whether `<object>` is a player, thing, room, or exit, followed by the flag letter for each flag set on `<object>`.

  With an `<object>`/`<attribute>`, the flag letters for each flag set on the given `<attribute>` are returned.

  Examples:
```sharp
@create Test
@set Test=no_command puppet
think flags(Test)
Tnp
```

    > think flags(me/describe)<br>
    $vp


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LFLAGS()](/reference/sharpmush-help/lflags-function/#lflags)
- [LIST()](/reference/sharpmush-help/list-function/#list)
- [ANDLFLAGS()](/reference/sharpmush-help/andflags-function/#andflags)
- [flags](/reference/sharpmush-help/flags/#flags)
- [ORLFLAGS()](/reference/sharpmush-help/orflags-function/#orflags)

</nav>

