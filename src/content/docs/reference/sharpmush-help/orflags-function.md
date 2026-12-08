---
title: "orflags()"
description: "SharpMUSH documentation for orflags()"
sidebar:
  hidden: true
---

## orflags()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`orflags(<object>, <string of flag characters>)`<br>
`orlflags(<object>, <list of flag names>)`

  These functions return 1 if `<object>` has any of the given flags, and 0 if it does not. orflags() takes a string of single flag letters, while orlflags() takes a space-separated list of flag names. In both cases, a ! before the flag means "not flag".

  If there is a syntax error like a ! without a following flag, '#-1 INVALID FLAG' is returned. Unknown flags are treated as being not set.

  Examples: Check to see if %# is set Wizard, Dark, or not set Ansi.<br>
    > say orflags(%#, WD!A)<br>
    > say orlflags(%#, wizard dark !ansi)


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ANDFLAGS()](/reference/sharpmush-help/andflags-function/#andflags)
- [FLAGS()](/reference/sharpmush-help/flags-function/#flags)
- [LFLAGS()](/reference/sharpmush-help/lflags-function/#lflags)
- [ORLPOWERS()](/reference/sharpmush-help/orlpowers-function/#orlpowers)

</nav>

