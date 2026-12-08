---
title: "DARK"
description: "SharpMUSH documentation for DARK"
sidebar:
  hidden: true
---

## DARK

**Flag: DARK (all types)**

When a room is set DARK, only objects which are set LIGHT will show up in the rooms contents list when someone "look"s in the room. Exits which are set DARK do not show up in a room's Obvious Exits list.

DARK players and things do not show up in the contents list of rooms. A DARK player is hidden only if they are a wizard or hold the CAN_DARK power. Puppets and Audible things with an `@forwardlist` will not be hidden by the flag.

Note that players and things still trigger enter/leave messages, etc, in DARK rooms.

If the "full_invis" `@config` option is on, DARK players and things will show up as "Someone" or "Something", respectively, when they speak.

DARK does not hide a player from the WHO list. To disappear completely, use `@hide` as well.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LIGHT](/reference/sharpmush-help/light/#light)
- [@hide](/reference/sharpmush-help/hide-command/#hide)
- [cv](/reference/sharpmush-help/cd/#cd)
- [HEAR_CONNECT](/reference/sharpmush-help/hear_connect/#hear_connect)

</nav>

