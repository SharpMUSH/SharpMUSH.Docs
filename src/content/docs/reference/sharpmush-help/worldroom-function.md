---
title: "worldroom()"
description: "SharpMUSH documentation for worldroom()"
sidebar:
  hidden: true
---

## worldroom()

- `worldroom(<map>, <x>, <y>[, <z>])`
- `worldroom(<map>, <x>,<y>,<z>)`

Returns the room on a place: the one placed there with [@world room](/reference/sharpmush-help/world-command/#rooms-on-a-map), or else the one lent to it. If it has neither, a room is lent to it now (see [@world sweep](/reference/sharpmush-help/world-command/#lent-rooms)). The second form takes the place as one argument, as [worldway()](/reference/sharpmush-help/worldway-function/#worldway) gives it with `to`. A place with nothing painted gives `#-1 NOTHING THERE`. You must control the map.

Because it can change the game, it gives `#-1 FUNCTION DISABLED` where side-effect functions are turned off, and needs the SIDEFX flag where they need it.

```sharp
> think name(worldroom(Wilds, 4, 4))
```

Output: Old Oak

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [world functions](/reference/sharpmush-help/world-functions/#world-functions)

</nav>

