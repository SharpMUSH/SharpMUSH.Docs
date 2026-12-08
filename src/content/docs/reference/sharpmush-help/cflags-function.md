---
title: "cflags()"
description: "SharpMUSH documentation for cflags()"
sidebar:
  hidden: true
---

## cflags()

`cflags(<channel>[,<object>])`<br>
`clflags(<channel>[,<object>])`

- **cflags()** and **clflags()**: With one argument, *\<channel\>*'s privileges; with two, *\<object\>*'s own flags on that channel. `cflags()` abbreviates each to its single letter and `clflags()` spells it out; that is the only difference between them. See [@CHANNEL PRIVS](/reference/sharpmush-help/channel-privs-command/#channel-privs) for the privilege letters; a member's own flags are `Q`uiet, `H`ide, `G`ag and `C`ombine. Reading another object's flags requires that you be able to examine it, and answers `#-1 NOT ON CHANNEL` when it is not a member.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

