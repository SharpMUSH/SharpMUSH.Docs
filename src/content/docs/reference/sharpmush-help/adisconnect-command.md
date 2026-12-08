---
title: "@adisconnect"
description: "SharpMUSH documentation for @adisconnect"
sidebar:
  hidden: true
---

## @adisconnect
`@adisconnect <object>[=<action list>]`

Sets the actions to be taken by `<object>` when a player disconnects from the game. @adisconnects are triggered on disconnecting players, their locations (if the room_connects @config option is true), their zone object/objects in their zone master room, and objects in the Master Room.

One argument is passed to @adisconnect:<br>
%1 = number of remaining connections (0 if a full disconnect)

### Example
```sharp
> @adisconnect me = home
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@aconnect](/reference/sharpmush-help/aconnect-command/#aconnect)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [RECV()](/reference/sharpmush-help/recv-function/#recv)
- [SENT()](/reference/sharpmush-help/sent-function/#sent)
- [CMDS()](/reference/sharpmush-help/cmds-function/#cmds)
- [EVENTS](/reference/sharpmush-help/events/#events)

</nav>

