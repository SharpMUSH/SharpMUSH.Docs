---
title: "where()"
description: "SharpMUSH documentation for where()"
sidebar:
  hidden: true
---

## where()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`where(<object>)`

  This function returns the "true" location of an object. This is the standard location (i.e. where the object is) for things and players, the source room for exits, and #-1 for rooms.

  In other words, the "true" location of an object is where it is linked into the database. For example, an exit appears in the room of its "home", not its "location" (the LOC() function on an exit<br>
  will return the latter). A room's "real" location is always Nothing (the LOC() function will return its drop-to).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ROOM()](/reference/sharpmush-help/room-function/#room)
- [LOC()](/reference/sharpmush-help/loc-function/#loc)
- [RNUM()](/reference/sharpmush-help/rnum-function/#rnum)
- [locate()](/reference/sharpmush-help/locate-function/#locate)
- [HOME()](/reference/sharpmush-help/home-function/#home)
- [@whereis](/reference/sharpmush-help/whereis-command/#whereis)
- [RLOC()](/reference/sharpmush-help/rloc-function/#rloc)

</nav>

