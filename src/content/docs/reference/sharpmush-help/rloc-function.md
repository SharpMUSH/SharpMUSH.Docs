---
title: "rloc()"
description: "SharpMUSH documentation for rloc()"
sidebar:
  hidden: true
---

## rloc()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`rloc(<object>, <levels>)`

  This function may be used to the get the location of `<object>`'s location (and on through the levels of locations), substituting for repeated nested loc() calls. `<levels>` indicates the number of loc()-equivalent calls to make; i.e., loc(loc(`<object>`)) is equivalent to rloc(`<object>`,2). rloc(`<object>`,0) is equivalent to num(`<object>`), and rloc(`<object>`,1) is equivalent to loc(`<object>`).

  If rloc() encounters a room, the dbref of that room is returned. If rloc() encounters an exit, the dbref of that exit's source room is returned. You must control `<object>`, be near it, or it must be a findable player.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOC()](/reference/sharpmush-help/loc-function/#loc)
- [WHERE()](/reference/sharpmush-help/where-function/#where)
- [ROOM()](/reference/sharpmush-help/room-function/#room)
- [RNUM()](/reference/sharpmush-help/rnum-function/#rnum)
- [locate()](/reference/sharpmush-help/locate-function/#locate)

</nav>

