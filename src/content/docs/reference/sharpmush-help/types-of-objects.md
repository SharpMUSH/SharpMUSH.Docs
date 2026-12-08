---
title: "Types of Objects"
description: "SharpMUSH documentation for Types of Objects"
sidebar:
  hidden: true
---

## Types of Objects
  Everything on a MUSH is an object in the MUSH database. There are four main types of objects: players, things (once called 'objects'), rooms and exits. You can see the type of an object when you 'examine' it, or with the `type()` function.

  There is no garbage object in SharpMUSH: a destroyed object goes onto the recover list, and its number is free once its entry is gone. See [garbage](/reference/sharpmush-help/garbage/#garbage).

  For more information on each type, see [players](/reference/sharpmush-help/players/#players), [things](/reference/sharpmush-help/things/#things), [rooms](/reference/sharpmush-help/rooms/#rooms), [exits](/reference/sharpmush-help/exits/#exits) and [garbage](/reference/sharpmush-help/garbage/#garbage).

  The `@stats` command lists how many objects of each type currently exits in the database.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TYPE()](/reference/sharpmush-help/type-function/#type)
- [HASTYPE()](/reference/sharpmush-help/hastype-function/#hastype)

</nav>

