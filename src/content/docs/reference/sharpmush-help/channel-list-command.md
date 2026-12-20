---
title: "@channel list"
description: "SharpMUSH documentation for @channel list"
sidebar:
  hidden: true
---

## @channel list

The output of `@channel/list` is one header line and one row per channel:
```text
Name                           Users     Msgs Chan Type        Status    Buf
Public                            12      843 [-P----o -----*] [On     ]   1
Admin                              3       17 [-P-A--- js---- ] [Off    ]   0
```

- **Name** is the channel's name, padded to 30 columns. A longer name overflows the column rather than being truncated. In a client that shows links, the name is a link: on a channel you are on it recalls the channel, and on one you are not on it joins. A client with menus also offers Who, About (`@channel/what`) and, on a channel you are on, Gag (Ungag when you have gagged it) and Leave.
- **Users** is how many of its members are listed by [@channel joining](/reference/sharpmush-help/channel-joining-command/#channel-joining): connected players, things, and members hiding on the channel only if you may see them.
- **Msgs** is how many messages the channel's recall buffer holds.
- **Chan Type** is two groups in one bracket. The first seven characters are the channel's privileges, a `-` where the privilege is absent: `D`isabled, `P`layer, Object (`T`), `A`dmin or `W`izard, `Q`uiet, `H`ide_ok, `o`pen. The next six are its locks and your relationship to it: `j`oin, `s`peak, `m`od, see (`v`), `h`ide, and `*` if you own the channel.
- **Status** is `On`, `Off`, or `Gag` if you are gagging the channel, followed by a character each for your own `Q` (muted), `H` (hidden) and `C` (combined) flags on it.
- **Buf** is the channel's configured buffer size.

`@channel/list/quiet` replaces all of that with a single line:
```text
[CHAT] Channel list: Public, Admin
```
which reads `(None)` when nothing matched.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@channel joining](/reference/sharpmush-help/channel-joining-command/#channel-joining)
- [@CHANNEL ADMIN](/reference/sharpmush-help/channel-admin-command/#channel-admin)
- [@CHANNEL CLOCK](/reference/sharpmush-help/channel-clock-command/#channel-clock)

</nav>

