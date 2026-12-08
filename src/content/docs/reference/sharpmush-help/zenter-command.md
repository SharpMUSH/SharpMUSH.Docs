---
title: "@zenter"
description: "SharpMUSH documentation for @zenter"
sidebar:
  hidden: true
---

## @zenter
`@zenter <object>[=<message>]`<br>
`@ozenter <object>[=<message>]`<br>
`@azenter <object>[=<action list>]`

These attributes set the message shown to a player when he enters the zone `<object>`, the message shown to others in the room the player enters when he enters the zone, and the action to be taken by the zone `<object>` when the player moves into an area zoned to it.

Entry into a new zone is said to occur when a player goes from a room not in the zone to a room in the zone. "Room" in this context means the player's absolute room (outermost container), so entering and leaving unzoned objects within a zoned room doesn't trigger these.

Zone entry is assumed to occur before room entry, so these are triggered before the room's `@[oa]enter`.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@zleave](/reference/sharpmush-help/zleave-command/#zleave)
- [zones](/reference/sharpmush-help/zones/#zones)
- [@zemit](/reference/sharpmush-help/zemit-command/#zemit)
- [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

