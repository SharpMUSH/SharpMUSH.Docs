---
title: "@link"
description: "SharpMUSH documentation for @link"
sidebar:
  hidden: true
---

## @link

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@link[/preserve] <object>=[<dbref> | here | home | variable]`

Links `<object>` to either a room or a thing. If a thing or player is linked, that sets the object's HOME. If a room is linked, that sets the object's drop-to room, which is where objects that are dropped in the room will be sent to.

Most often, @link is used to link or relink an exit to a destination room. In order to link an exit to a room, you must either own or control the room, OR the room must be set LINK_OK. If the exit is currently unlinked, and you pass its @lock/link, you may link it even if you do not own it. In this case, the exit will be @chowned to you (and set HALT). The Wizard-only `/preserve` switch can be used to link without @chowning and HALTing the exit.

If the destination of an exit is "variable", its destination is determined at the time of travel by the attribute DESTINATION on the exit, which is evaluated like a U()-function. You must have permission to link to whatever the DESTINATION evaluates to in order for the exit to work. If there's no DESTINATION attribute, the EXITTO attribute is also tried.

If the destination is "home", those who travel through the exit will be sent to their homes. A room linked to "home" sends whatever is dropped in it to that object's own home.

LINK_OK objects can also be used as semaphores, and any object can be @parented to them.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [EXITS](/reference/sharpmush-help/exits/#exits)
- [@open](/reference/sharpmush-help/open-command/#open)
- [@dig](/reference/sharpmush-help/dig-command/#dig)
- [DROP-TOS](/reference/sharpmush-help/drop-tos/#drop-tos)
- [HOMES](/reference/sharpmush-help/homes/#homes)
- [@unlink](/reference/sharpmush-help/unlink-command/#unlink)
- [LINK()](/reference/sharpmush-help/link-function/#link)
- [LINK_OK](/reference/sharpmush-help/link_ok/#link_ok)
- [Linking](/reference/sharpmush-help/linking/#linking)

</nav>

