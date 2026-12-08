---
title: "xwho()"
description: "SharpMUSH documentation for xwho()"
sidebar:
  hidden: true
---

## xwho()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`xwho([<looker>, ]<start>, <count>)`<br>
`xmwho(<start>, <count>)`<br>
`xwhoid([<looker>, ]<start>, <count>)`<br>
`xmwhoid(<start>, <count>)`

  xwho() fetches `<count>` or fewer player dbrefs from the list of connected players, starting at position `<start>`. It is useful when the number of players connected causes lwho() or pemits in +who $-commands to exceed buffer limits. If a `<looker>` is given, only includes players who `<looker>` can see are online. It is equivalent to:

`extract(lwho([<looker>]), <start>, <count>)`

  xmwho() does not include hidden players (like mwho()).

  xwhoid() and xmwhoid() return objids instead of dbrefs.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LWHO()](/reference/sharpmush-help/lwho-function/#lwho)
- [MWHO()](/reference/sharpmush-help/mwho-function/#mwho)
- [NMWHO()](/reference/sharpmush-help/nmwho-function/#nmwho)
- [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho)

</nav>

