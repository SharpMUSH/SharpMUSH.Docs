---
title: "@cemit"
description: "SharpMUSH documentation for @cemit"
sidebar:
  hidden: true
---

## @cemit

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `@cemit[/noisy|/silent][/noeval][/spoof] <channel>=<message>`
- `@nscemit[/noisy|/silent][/noeval] <channel>=<message>`
- `cemit(<channel>, <message>[, <noisy>[, <picture>]])`
- `nscemit(<channel>, <message>[, <noisy>[, <picture>]])`

@cemit emits *\<message\>* on *\<channel\>*. It does not include your name. The channel prefix is included if the /noisy switch is given, and omitted if /silent is given - if neither is given, the default behaviour is controlled by the noisy_cemit @config option. The /noeval switch prevents *\<message\>* from being evaluated.

You must be able to speak on the channel, or have the See_All and Pemit_All @powers, to @cemit on the channel.

@nscemit is exactly the same, but does not produce nospoof information when used by players with the Can_spoof @power. `@cemit/spoof` is the same as @nscemit.

cemit() and nscemit() work the same as @cemit/silent and @nscemit/silent, respectively. If *\<noisy\>* is given as a true value, they work like @cemit/noisy and @nscemit/noisy, respectively, instead.

*\<picture\>* is shown beside the line in the web portal; see [Channel Pictures](/reference/sharpmush-help/channel-pictures/#channel-pictures).

@cemit is intended for use in writing extended chat systems. 

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@chat](/reference/sharpmush-help/chat-command/#chat)

</nav>

