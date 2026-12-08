---
title: "ENTER_OK"
description: "SharpMUSH documentation for ENTER_OK"
sidebar:
  hidden: true
---

## ENTER_OK

**Flag: ENTER_OK (all types)**

If a player or thing is ENTER_OK, someone may:
* "enter" it, if they pass its `@lock/enter`
* "give" to it, if they pass its `@lock/from`
* "@tel" something into it, if they pass its `@lock/tel`

If a room is ENTER_OK, anyone can "@tel" to it, if they pass its `@lock/tel`. This does not allow linking exits to it.

If an exit is ENTER_OK, anyone can use it, if they pass its `@lock/use`. This is the same as being publically linkable.

If a thing is ENTER_OK, anyone can enter it (if they pass its `@lock/enter`), and anyone can "@tel" into it (if they pass its `@lock/tel`). This is useful for vehicles and buildings.

ENTER_OK is often used in conjunction with AUDIBLE on vehicles and buildings.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [enter](/reference/sharpmush-help/enter/#enter)
- [give](/reference/sharpmush-help/give/#give)
- [@teleport](/reference/sharpmush-help/teleport-command/#teleport)
- [LOCKING](/reference/sharpmush-help/locking/#locking)

</nav>

