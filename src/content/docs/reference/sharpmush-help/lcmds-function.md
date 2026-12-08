---
title: "lcmds()"
description: "SharpMUSH documentation for lcmds()"
sidebar:
  hidden: true
---

## lcmds()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lcmds(<object>[/<pattern>][, <osep>[, <type>]])`

  Returns the patterns of the $-commands on `<object>`, in lower case. With `<type>` `^`, it returns the patterns of the ^-listens instead; `$` is the default. `<osep>` separates the patterns and defaults to a space. `<pattern>` limits which attributes are looked at, as in lattr(), and only attributes you can read count.

  Examples:
```sharp
&CMD.HELLO me=$Hello *:think Hello, %0!
&LISTEN.WAVE me=^* waves:think Someone waved.
think lcmds(me)
hello *
think lcmds(me, |, ^)
* waves
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LATTRCMDS()](/reference/sharpmush-help/lattrcmds-function/#lattrcmds)
- [LATTR()](/reference/sharpmush-help/lattr-function/#lattr)
- [user-defined commands](/reference/sharpmush-help/commands/#-commands)
- [LISTCOMMANDS()](/reference/sharpmush-help/listcommands-function/#listcommands)

</nav>

