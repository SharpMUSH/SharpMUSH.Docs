---
title: "leave"
description: "SharpMUSH documentation for leave"
sidebar:
  hidden: true
---

## leave

<p class="help-since">Since SharpMUSH 0.9.0</p>

`leave`

The command leave allows you to exit an object you have enter'ed into. When you leave an object, its @leave/@oleave/@oxleave messages are triggered, and its @aleave actions are triggered.

`leave` outputs the dbref of the room you arrive in.

`leave/quiet` leaves out your @move and @omove messages. With the `mux_quiet` @config option on, it leaves out the object's @leave and @oleave messages and the @oxenter of where you go instead, when you control the object you leave; its @aleave still runs.

The NO_LEAVE flag may be enabled on some MUSHes. Objects set with this flag cannot be left. @lock/leave may also be enabled on some MUSHes, which allows you to set who can leave the object. If you fail to leave, the object's @lfail/@olfail/@alfail messages/actions will be triggered.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [enter](/reference/sharpmush-help/enter/#enter)
- [@leave](/reference/sharpmush-help/leave-command/#leave)
- [@lfail](/reference/sharpmush-help/lfail-command/#lfail)
- [@ealias](/reference/sharpmush-help/ealias-command/#ealias)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [interiors](/reference/sharpmush-help/interiors/#interiors)
- [@aleave](/reference/sharpmush-help/leave-command/#leave)
- [NO_LEAVE](/reference/sharpmush-help/no_leave/#no_leave)

</nav>

