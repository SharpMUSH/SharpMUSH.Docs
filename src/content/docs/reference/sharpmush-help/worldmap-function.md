---
title: "worldmap()"
description: "SharpMUSH documentation for worldmap()"
sidebar:
  hidden: true
---

## worldmap()

`worldmap(<map>[, <field>])`

Returns one field describing a world map:

- `space`: `square`, `hex`, `pointy-hex` or `graph` (the default)
- `sides`: the sides of its places, by letter, separated by spaces. Empty on a graph map
- `ways`: the directions [worldway()](/reference/sharpmush-help/worldway-function/#worldway) takes on this map: the sides, then the corner steps. On a graph map, the name of every way out of any place
- `names`: on a graph map, every name each of those ways goes by, with `|` between ways
- `levels`: the levels painted, lowest first
- `box`: the painted area as `<left> <bottom> <right> <top>`. Empty before anything is painted

```sharp
> think worldmap(Steppe)/[worldmap(Steppe, sides)]
> think worldmap(Wilds, ways)
> think worldmap(Wilds, box)
```

Output:
```
hex/n ne se s sw nw u d
n e s w ne nw se sw u d
0 0 9 9
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [world functions](/reference/sharpmush-help/world-functions/#world-functions)

</nav>

