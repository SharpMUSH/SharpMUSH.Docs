---
title: "music()"
description: "SharpMUSH documentation for music()"
sidebar:
  hidden: true
---

## music()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`music(<file>[, <volume>[, <repeats>]])`

As [SOUND()](/reference/sharpmush-help/sound-function/#sound), for background music: one piece plays at a time, and MXP has a channel of its own for it. `music(theme.mid,,-1)` plays until something stops it.

Mudlet is sent Client.Media.Play as music under the key `music`, so a new piece replaces the one playing.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SOUND()](/reference/sharpmush-help/sound-function/#sound)
- [STOPSOUND()](/reference/sharpmush-help/stopsound-function/#stopsound)

</nav>

