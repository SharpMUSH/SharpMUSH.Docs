---
title: "nmwho()"
description: "SharpMUSH documentation for nmwho()"
sidebar:
  hidden: true
---

## nmwho()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`nwho([<viewer>])`<br>
`nmwho()`

  nwho() returns a count of all currently-connected players. When mortals use this function, hidden players are NOT counted. See_All players can specify a `<viewer>` to get a count of the number of players that `<viewer>` can see is online.

  nmwho() returns a count of all currently connected, non-hidden players. It's exactly the same as nwho() used by a mortal, and is suitable for use on privileged global objects that always need an unprivileged count of who is online.

  These functions are equivalent to `words(lwho([<viewer>]))` and `words(mwho())`, but are more efficient, and don't suffer from buffer constraints.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LWHO()](/reference/sharpmush-help/lwho-function/#lwho)
- [MWHO()](/reference/sharpmush-help/mwho-function/#mwho)
- [XWHO()](/reference/sharpmush-help/xwho-function/#xwho)

</nav>

