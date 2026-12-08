---
title: "rnum()"
description: "SharpMUSH documentation for rnum()"
sidebar:
  hidden: true
---

## rnum()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`rnum(<container>, <object>)`

  This function looks for an object called `<object>` located inside `<container>`. If a single matching object is found, its dbref is returned. If several matching objects are found, #-2 is returned, and if nothing matches, or you lack permission, #-1 is returned.

  You must be able to examine `<container>` to use this function.

  This function is deprecated; locate(`<container>`, `<object>`, i) should be used instead.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [locate()](/reference/sharpmush-help/locate-function/#locate)
- [NUM()](/reference/sharpmush-help/num-function/#num)
- [RLOC()](/reference/sharpmush-help/rloc-function/#rloc)
- [ROOM()](/reference/sharpmush-help/room-function/#room)
- [LOC()](/reference/sharpmush-help/loc-function/#loc)
- [WHERE()](/reference/sharpmush-help/where-function/#where)

</nav>

