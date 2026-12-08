---
title: "comalias()"
description: "SharpMUSH documentation for comalias()"
sidebar:
  hidden: true
---

## comalias()

`comalias(<object>,<channel>)`<br>
`comtitle(<object>,<channel>)`<br>
`chanobj(<channel>)`

TinyMUX's comsys functions (see [muxcomsys](/reference/sharpmush-help/mux-comsys/#mux-comsys)).

- **comalias()**: the first `addcom` alias *\<object\>* holds for *\<channel\>*, in lower case, or nothing when it has none.
- **comtitle()**: *\<object\>*'s title on *\<channel\>*, as ctitle() gives it.
- **chanobj()**: *\<channel\>*'s mogrifier, which stands in for TinyMUX's channel object, or `#-1` when it has none (see [mogrifier members](/reference/sharpmush-help/mogrifier/#members-joining-and-leaving)).

comalias() and comtitle() answer only for objects you control; for anything else they answer `#-1 PERMISSION DENIED`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

