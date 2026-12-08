---
title: "andflags()"
description: "SharpMUSH documentation for andflags()"
sidebar:
  hidden: true
---

## andflags()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`andflags(<object>, <string of flag letters>)`<br>
`andlflags(<object>, <list of flag names>)`

  These functions return 1 if `<object>` has all of the given flags, and 0 if it does not. andflags() takes a string of single flag letters, while andlflags() takes a space-separated list of flag names. In both cases, a ! before the flag means "not flag".

  If there is a syntax error like a ! without a following flag, '#-1 INVALID FLAG' is returned. Unknown flags are treated as being not set.

  Example: Check to see if %# is set Wizard and Dark, but not Ansi.<br>
    > say andflags(%#, WD!A)<br>
    > say andlflags(%#, wizard dark !ansi)


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ORFLAGS()](/reference/sharpmush-help/orflags-function/#orflags)
- [FLAGS()](/reference/sharpmush-help/flags-function/#flags)
- [LFLAGS()](/reference/sharpmush-help/lflags-function/#lflags)

</nav>

