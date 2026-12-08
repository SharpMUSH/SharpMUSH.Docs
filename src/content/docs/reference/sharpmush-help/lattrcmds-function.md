---
title: "lattrcmds()"
description: "SharpMUSH documentation for lattrcmds()"
sidebar:
  hidden: true
---

## lattrcmds()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lattrcmds(<object>[/<pattern>])`

  Returns the names of the attributes on `<object>` that hold a $-command. `<pattern>` limits which attributes are looked at, as in lattr(). Only attributes you can read are listed.

  Example:
```sharp
&CMD.HELLO me=$hello:think Hello!
&NOTE me=Just text.
think lattrcmds(me/CMD.*)
CMD.HELLO
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LCMDS()](/reference/sharpmush-help/lcmds-function/#lcmds)
- [LATTR()](/reference/sharpmush-help/lattr-function/#lattr)
- [user-defined commands](/reference/sharpmush-help/commands/#-commands)

</nav>

