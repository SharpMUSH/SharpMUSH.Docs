---
title: "stopsound()"
description: "SharpMUSH documentation for stopsound()"
sidebar:
  hidden: true
---

## stopsound()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`stopsound([<channel>])`

Silences what is playing. *&lt;channel&gt;* is `effects` or `music`; with none, both stop.

Mudlet is sent Client.Media.Stop for sounds, for music, or with nothing named, for everything.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SOUND()](/reference/sharpmush-help/sound-function/#sound)
- [MUSIC()](/reference/sharpmush-help/music-function/#music)

</nav>

