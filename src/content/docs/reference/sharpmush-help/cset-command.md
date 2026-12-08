---
title: "@cset"
description: "SharpMUSH documentation for @cset"
sidebar:
  hidden: true
---

## @cset

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@cset/<option> <channel>[=<value>]`

TinyMUX's `@cset` changes one channel setting. Each option is a `@channel` or `@clock` change, made as you:

- `/public`: removes the see lock (`@clock/see <channel>=`), so everyone finds the channel in `@channel/list`
- `/private`: sets the see lock to `#FALSE`, so only its members and those with See_All find it
- `/loud`: removes the `quiet` privilege, so connects and disconnects are announced
- `/mute` or `/quiet`: adds the `quiet` privilege
- `/spoof` or `/anon`: adds the `nonames` privilege, so a message shows the title without the speaker's name
- `/nospoof`: removes the `nonames` privilege
- `/log`: `@channel/buffer <channel>=<value>`, how many messages the channel keeps
- `/object`: `@channel/mogrifier <channel>=<value>`, the object that stands in for TinyMUX's channel object (see [mogrifier members](/reference/sharpmush-help/mogrifier/#members-joining-and-leaving))

`/header` and `/timestamp_logs` have no SharpMUSH equivalent, and say so.

Example:

```
> @cset/mute Public
> think clflags(Public)
```

Output: `Player Object Quiet`

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MUX Channel Admin](/reference/sharpmush-help/mux-channel-admin/#mux-channel-admin)
- [@channel/buffer](/reference/sharpmush-help/channel-other-command/#channel-other)
- [@CHANNEL CLOCK](/reference/sharpmush-help/channel-clock-command/#channel-clock)
- [@cpflags](/reference/sharpmush-help/mux-channel-admin/#mux-channel-admin)

</nav>

