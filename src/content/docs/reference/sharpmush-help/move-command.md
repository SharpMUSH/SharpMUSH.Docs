---
title: "@move"
description: "SharpMUSH documentation for @move"
sidebar:
  hidden: true
---

## @move
`@move <object>[=<message>]`<br>
`@omove <object>[=<message>]`<br>
`@oxmove <object>[=<message>]`<br>
`@amove <object>[=<action list>]`

These attributes contain the message shown to `<object>` immediately after it moves, the message shown to others in the room `<object>` moves into, the message shown to objects in the location `<object>` leaves, and the actions to be taken when `<object>` moves, respectively. Please note that long @omoves are frequently found annoying.

The `<object>`'s new location is in %0 and the old location it moved from in %1.

### Example
```sharp
> @move me=You moved! You are now in the room: [name(here)].
> @omove me=stalks into the room wearing a malevolent expression.
> @oxmove me=stalks away, glaring.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [go](/reference/sharpmush-help/go/#go)
- [@move](/reference/sharpmush-help/move-command/#move)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

