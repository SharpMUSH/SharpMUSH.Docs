---
title: "worldplace()"
description: "SharpMUSH documentation for worldplace()"
sidebar:
  hidden: true
---

## worldplace()

`worldplace(<room>[, <field>])`

Returns where a room is on a world map, or nothing when it is on none:

- `coords`: the place, as `x,y,z` (the default)
- `x`, `y` or `z`: one of them
- `map`: the map
- `id`: the place's id, as `` MAP`PLACE `` holds it
- `permanent`: 1 when the room was placed there to stay, else 0

You must be able to examine the room, unless you are in it. Anything but a room gives `#-1 NOT A ROOM`.

```sharp
> think worldplace(here)
```

Output: 4,4,0

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [world functions](/reference/sharpmush-help/world-functions/#world-functions)

</nav>

