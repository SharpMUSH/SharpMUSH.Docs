---
title: "@scan"
description: "SharpMUSH documentation for @scan"
sidebar:
  hidden: true
---

## @scan

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@scan[/<switches>] <command>`

@scan gives you a list of all objects containing $-commands (user-defined commands) which could match `<command>`. If given no switches, it checks you, your possessions, your location, objects in your location, the zone/zone master room of your location, your zone, and objects in the master room. It does NOT stop when it gets a match, but rather, finds all possible matches. It also tells how many commands on each object were matched, and what attributes they are in. It does NOT scan objects that you do not control and are not set VISUAL.

`@scan` outputs the `<object>/<attribute>` pairs matched, as `scan()` returns them.

This command any combination of these four switches:
- /room -- just matches on your location and objects in it.
- /self -- just matches on you and anything you're carrying.
- /zone -- just matches on zones of your location and yourself.
- /globals -- just matches on objects in the master room.

If no switch is given, all locations are checked. `<command>` must be entered exactly as you would type it (so, to match the $-command `$foo *:` you must type '`@scan foo <something>`', not just '`@scan foo`').


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [$-commands](/reference/sharpmush-help/commands/#-commands)
- [evaluation order](/reference/sharpmush-help/evaluation-order/#evaluation-order)
- [@sweep](/reference/sharpmush-help/sweep-command/#sweep)
- [SCAN()](/reference/sharpmush-help/scan-function/#scan)

</nav>

