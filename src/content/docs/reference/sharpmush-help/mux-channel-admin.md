---
title: "MUX Channel Admin"
description: "SharpMUSH documentation for MUX Channel Admin"
sidebar:
  hidden: true
---

## MUX Channel Admin

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@ccreate <channel>`<br>
`@cdestroy <channel>`<br>
`@cboot[/quiet] <channel>=<object>`<br>
`@cwho <channel>[/all]`<br>
`@cchown <channel>=<player>`<br>
`@coflags <channel>=[!]join`<br>
`@cpflags <channel>=[!]join`

TinyMUX's channel commands. Each runs the `@channel` command it stands for, as you:

- `@ccreate` > `@channel/add <channel>=player object`, a channel players and objects may join
- `@cdestroy` > `@channel/delete`
- `@cboot` > `@channel/off <channel>=<object>`; `/quiet` is accepted and changes nothing
- `@cwho` > `@channel/who`, which lists every member, so `/all` changes nothing
- `@cchown` > `@channel/chown`
- `@coflags` and `@cpflags` add or remove the `object` or `player` privilege: whether objects or players may join. TinyMUX's `transmit` and `receive` flags have no equivalent; `@clock/speak` chooses who may speak.

Like `addcom`, they work only while `use_muxcomm` is on. `@cset` changes a channel's other settings.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@cset](/reference/sharpmush-help/cset-command/#cset)
- [MUX Comsys](/reference/sharpmush-help/mux-comsys/#mux-comsys)
- [@CHANNEL ADMIN](/reference/sharpmush-help/channel-admin-command/#channel-admin)

</nav>

