---
title: "MUX Comsys"
description: "SharpMUSH documentation for MUX Comsys"
sidebar:
  hidden: true
---

## MUX Comsys

<p class="help-since">Since SharpMUSH 0.9.0</p>


`addcom <alias>=<channel>`<br>
`delcom <alias>`<br>
`comlist`<br>
`comtitle <alias>=<title>`<br>
`@clist[/full]`

SharpMUSH provides the MUX comsys commands for players more familiar with them:

- `addcom <alias>=<channel>` joins `<channel>` and remembers `<alias>` for it
- `delcom <alias>` leaves the channel `<alias>` names and forgets the alias
- `comlist` lists your aliases, the channels they name, whether you are on each (`On`, `Gag` or `Off`) and your title there
- `comtitle <alias>=<title>` is `@channel/title <channel>=<title>`
- `<alias> <message>` > `@chat <channel>=<message>`, and `<alias> :<pose>` and `<alias> ;<pose>` pose
- `<alias> on` > `@channel/ungag <channel>`
- `<alias> off` > `@channel/gag <channel>`
- `<alias> who` > `@channel/who <channel>`
- `allcom on|off|who` does that on every channel your aliases name, and `clearcom` is `delcom` for every alias
- `@clist` > `@channel/list`; the `/full` switch is accepted and changes nothing

Aliases are stored on you as `` CHANALIAS`<alias> `` attributes, so they survive a disconnect. These commands and aliases work only while the `use_muxcomm` option is on; otherwise they answer `Command disabled.` Where a command takes a channel name rather than an alias you must give enough of the name to identify it uniquely.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@channel](/reference/sharpmush-help/channel-command/#channel)
- [@chat](/reference/sharpmush-help/chat-command/#chat)
- [CHAN_USEFIRSTMATCH](/reference/sharpmush-help/chan_usefirstmatch/#chan_usefirstmatch)
- [MUX Channel Admin](/reference/sharpmush-help/mux-channel-admin/#mux-channel-admin)

</nav>

