---
title: "zwho()"
description: "SharpMUSH documentation for zwho()"
sidebar:
  hidden: true
---

## zwho()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`zwho(<object>[, <viewer>])`<br>
`zmwho(<object>)`

  These functions return the dbrefs of all currently-connected players in locations @chzone'd to `<object>`. zmwho() does not include hidden players, while zwho() returns all players that the caller can see are online. You must be See_All or pass `<object>`'s @lock/zone to use these functions.

  See_All players can pass a `<viewer>` argument to zwho() to get only those players that `<viewer>` can see is online.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LWHO()](/reference/sharpmush-help/lwho-function/#lwho)
- [NMWHO()](/reference/sharpmush-help/nmwho-function/#nmwho)
- [ZONE()](/reference/sharpmush-help/zone-function/#zone)
- [ZFUN()](/reference/sharpmush-help/zfun-function/#zfun)
- [ZEMIT()](/reference/sharpmush-help/zemit-function/#zemit)

</nav>

