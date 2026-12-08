---
title: "playermem()"
description: "SharpMUSH documentation for playermem()"
sidebar:
  hidden: true
---

## playermem()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`playermem(<player>)`

  Returns how many bytes everything `<player>` owns holds, the player included, counted as [objmem()](/reference/sharpmush-help/objmem-function/#objmem) counts one object. You must be able to examine `<player>`; otherwise it returns `#-1 PERMISSION DENIED: CANNOT EXAMINE`. A name that is not a player's returns `#-1 NO MATCH`.

```sharp
> think [objmem(me)] [objmem(Box)] [playermem(me)]
99 20 119
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [OBJMEM()](/reference/sharpmush-help/objmem-function/#objmem)
- [PLAYMEM()](/reference/sharpmush-help/playmem-function/#playmem)
- [SIZE()](/reference/sharpmush-help/size-function/#size)

</nav>

