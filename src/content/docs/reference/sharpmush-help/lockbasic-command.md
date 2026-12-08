---
title: "@lock/basic"
description: "SharpMUSH documentation for @lock/basic"
sidebar:
  hidden: true
---

## @lock/basic

### Basic Lock
For exits, this lock controls who can pass through the exit.<br>
For players and things, it controls who can "get" the object.<br>
For rooms, it determines whether the @success or @failure verbs are triggered when someone "look"s at the room. However, even when the lock is failed, the "look" still occurs.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@asuccess](/reference/sharpmush-help/asuccess-command/#asuccess)
- [@afailure](/reference/sharpmush-help/afailure-command/#afailure)
- [go](/reference/sharpmush-help/go/#go)
- [get](/reference/sharpmush-help/get/#get)
- [look](/reference/sharpmush-help/look/#look)

</nav>


### Enter Lock
For players and things, the Enter lock controls who can "enter" an ENTER_OK object, as well as who can "empty" it. It has no meaning for exits or rooms.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@aenter](/reference/sharpmush-help/aenter-command/#aenter)
- [@aefail](/reference/sharpmush-help/aefail-command/#aefail)
- [ENTER_OK](/reference/sharpmush-help/enter_ok/#enter_ok)
- [enter](/reference/sharpmush-help/enter/#enter)
- [empty](/reference/sharpmush-help/empty/#empty)

</nav>


### Leave Lock
For players, things and rooms, the Leave lock controls who can leave the object, via "leave", "@teleport" or "goto". It has no meaning for exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@leave](/reference/sharpmush-help/leave-command/#leave)
- [@lfail](/reference/sharpmush-help/lfail-command/#lfail)
- [leave](/reference/sharpmush-help/leave/#leave)

</nav>


### Teleport Lock
For rooms, the Teleport lock controls who can "@teleport" into the room, if it has the JUMP_OK flag set. It has no meaning for players, things or exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [JUMP_OK](/reference/sharpmush-help/jump_ok/#jump_ok)
- [@teleport](/reference/sharpmush-help/teleport-command/#teleport)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [lock keys](/reference/sharpmush-help/lock-keys/#lock-keys)

</nav>

