---
title: "size()"
description: "SharpMUSH documentation for size()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "size-function",
  "lookup": "size()",
  "since": "0.9.0",
  "aliases": [
    "size"
  ],
  "sections": []
}
-->
## size()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`size(<player>[, <type>])`

size() is RhostMUSH's measure of the bytes a player and what they own hold, counted as [objmem()](/reference/sharpmush-help/objmem-function/#objmem) counts. It returns `#-1` when `<player>` matches nothing or you do not control it.

- Type 0, the default: everything the player owns, as [playermem()](/reference/sharpmush-help/playermem-function/#playermem) gives.
- Type 1: the names of everything the player owns, without attributes or locks.
- Type 2: the player alone, as [objmem()](/reference/sharpmush-help/objmem-function/#objmem) gives.
- Type 3: like type 2, for any object.

Only wizards may use size().

```sharp
> think [size(*Rook)] [size(*Rook,1)] [size(*Rook,2)]
119 7 99
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [objmem()](/reference/sharpmush-help/objmem-function/#objmem)
- [playermem()](/reference/sharpmush-help/playermem-function/#playermem)

</nav>

