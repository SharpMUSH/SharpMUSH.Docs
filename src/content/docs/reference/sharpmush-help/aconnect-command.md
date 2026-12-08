---
title: "@aconnect"
description: "SharpMUSH documentation for @aconnect"
sidebar:
  hidden: true
---

## @aconnect
`@aconnect <object>=<action list>`

Sets the actions to be taken by `<object>` when a player connects to the game. @aconnects are triggered on connecting players, their locations (if the room_connects @config option is true), their zone object/objects in their zone master room, and objects in the Master Room.

Note that long and spammy @aconnect messages, whether in your room or on a channel, are frequently found annoying by other players.

One argument is passed to @aconnect:<br>
%1 = number of player connections (1 if this is an initial connect)

### Example
```sharp
> @aconnect me=+who ; +bbscan
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@adisconnect](/reference/sharpmush-help/adisconnect-command/#adisconnect)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [EVENTS](/reference/sharpmush-help/events/#events)

</nav>

