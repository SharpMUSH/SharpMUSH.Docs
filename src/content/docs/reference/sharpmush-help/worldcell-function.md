---
title: "worldcell()"
description: "SharpMUSH documentation for worldcell()"
sidebar:
  hidden: true
---

## worldcell()

`worldcell(<map>, <x>, <y>[, <z>[, <field>]])`

Returns one field of a place:

- `type`: its terrain type (the default). Empty when nothing is painted there
- `label`: its type's label, from the map's legend
- `name`: the name [@world place](/reference/sharpmush-help/world-command/#naming-places) gave it
- `data`: the JSON [@world data](/reference/sharpmush-help/world-command/#a-places-data) keeps there
- `closed`: 1 when its type is closed, else 0
- `reason`: why its type is closed
- `id`: an id that stays the same for that place, for a client's mapper
- `room`: the room on the place, lent or placed. Empty when there is none; reading this field does not lend one
- `permanent`: 1 when that room was placed there to stay, else 0
- `ways`: the ways out of it that [worldway()](/reference/sharpmush-help/worldway-function/#worldway) takes. On a graph map, its own ways, by name

Any other field is `#-1 BAD FIELD`.

```sharp
> think worldcell(Wilds, 4, 4)/[worldcell(Wilds, 4, 4, , name)]
```

Output: forest/Old Oak

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [world functions](/reference/sharpmush-help/world-functions/#world-functions)

</nav>

