---
title: "go"
description: "SharpMUSH documentation for go"
sidebar:
  hidden: true
---

## go

<p class="help-since">Since SharpMUSH 0.9.0</p>

`go[to] <direction>`<br>
`go[to] home`<br>
`move <direction>`<br>
`move home`

Goes in the specified direction. `<Direction>` can be the name or alias of an exit in your area, the enter alias of an object in your area, or the leave alias of the object you are in. You do not need to use the word 'go' or 'move', in fact -- simply typing the direction will have the same effect.

Moving outputs the dbref of the room you arrive in.

'go home' is a special command that returns you to your home room/object.

`goto/quiet` leaves out the exit's success and drop messages and your @move and @omove; the action attributes still run. With the `mux_quiet` @config option on, it leaves out the exit's @osuccess, @asuccess, @odrop and @adrop instead, and only when you control the exit; you still see its success and drop messages.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [walk](/reference/sharpmush-help/walk/#walk)
- [HOMES](/reference/sharpmush-help/homes/#homes)
- [@link](/reference/sharpmush-help/link-command/#link)
- [@ealias](/reference/sharpmush-help/ealias-command/#ealias)
- [EXITS](/reference/sharpmush-help/exits/#exits)
- [movement](/reference/sharpmush-help/movement/#movement)

</nav>

