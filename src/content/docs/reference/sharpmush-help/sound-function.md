---
title: "sound()"
description: "SharpMUSH documentation for sound()"
sidebar:
  hidden: true
---

## sound()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sound(<file>[, <volume>[, <repeats>]])`

Plays a sound effect. *&lt;file&gt;* is a file the client resolves against the game's own sound directory, or an absolute address. *&lt;volume&gt;* is 0 to 100. *&lt;repeats&gt;* is how many times to play it, or `-1` to play it until it is stopped.

MXP gets `<SOUND>`, Pueblo `<img xch_sound>`, the web portal an `<audio>` element the page decides whether to play, and a plain telnet client nothing at all.

A client such as Mudlet that lists Client.Media in GMCP Core.Supports is sent GMCP Client.Media.Play before the line, with *&lt;repeats&gt;* as its loops. A full address is fetched from where it says; a file name is fetched from the game's `media_base_url` (see [@config net](/reference/sharpmush-help/config-net-command/#config-net)).

### Example
```sharp
> @pemit %#=[sound(door.wav,80)]The door creaks open.
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MUSIC()](/reference/sharpmush-help/music-function/#music)
- [STOPSOUND()](/reference/sharpmush-help/stopsound-function/#stopsound)
- [MEDIA FUNCTIONS](/reference/sharpmush-help/media-functions/#media-functions)

</nav>

