---
title: "atrlock()"
description: "SharpMUSH documentation for atrlock()"
sidebar:
  hidden: true
---

## atrlock()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`atrlock(<object>/<attrib>[, [on|off]])`

  When given a single `<object>`/`<attribute>` pair as an argument, returns 1 if the attribute is locked, 0 if unlocked, and #-1 if the attribute doesn't exist or can't be read by the function's caller.

  When given a second argument of "on" (or "off"), attempts to lock (or unlock) the specified attribute, as per @atrlock.

  A locked attribute is one which has the "locked" attribute flag, so this function is roughly equivalent to:

`hasattr(<object>/<attrib>, locked)`<br>
`set(<object>/<attribute>, [!]locked)`

  except that the attribute's owner is also changed when you lock it via atrlock().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@atrlock](/reference/sharpmush-help/atrlock-command/#atrlock)
- [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [HASFLAG()](/reference/sharpmush-help/hasflag-function/#hasflag)

</nav>

