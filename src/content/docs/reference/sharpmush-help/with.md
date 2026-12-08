---
title: "with"
description: "SharpMUSH documentation for with"
sidebar:
  hidden: true
---

## with

<p class="help-since">Since SharpMUSH 0.9.0</p>

`with[/room][/noeval] <obj>=<command>`

Attempts to run a user-defined command on a specific object. If the `/room` switch is given, `<obj>` must be a room or your current location, and its contents are checked for commands as if it was a master room. With `/noeval`, `<obj>` and `<command>` are used as typed, without being evaluated.

`with` outputs what the command it ran output. See [command output](/reference/sharpmush-help/command-output/#command-output).

`<obj>` must be an object near you, an object you control, your ZMO or (if the `/room` switch is given) the Master Room.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [$-commands](/reference/sharpmush-help/commands/#-commands)
- [evaluation order](/reference/sharpmush-help/evaluation-order/#evaluation-order)

</nav>

