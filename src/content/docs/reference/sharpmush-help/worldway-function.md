---
title: "worldway()"
description: "SharpMUSH documentation for worldway()"
sidebar:
  hidden: true
---

## worldway()

`worldway(<map>, <x>, <y>, <z>, <direction>[, <field>[, <mover>]])`

Returns one field of the way out of a place in `<direction>`: a side or corner step [worldmap()](/reference/sharpmush-help/worldmap-function/#worldmap) lists, or on a graph map a way's name (see [@world link](/reference/sharpmush-help/world-command/#ways-on-a-graph-map)). Any other gives `#-1 BAD DIRECTION`. The fields:

- `state`: how a mover fares (the default)
- `reason`: why, when the way is not open
- `to`: the place it leads to, as `x,y,z`. Empty when there is no such way

The state is `open`, `oneway` (open this way but not back), `lock` (a locked side or a terrain lock; see [@world lock](/reference/sharpmush-help/world-command/#locks)), `closed` (into a closed terrain type), `wall` (a wall, or a one-way side the wrong way round) or `none` (nothing painted there, or no such way). A corner step (a square map's diagonals, a hex map's `e` and `w`) is as good as the better of its two routes round the corner.

With a `<mover>`, each lock on the way is tested against them, with the map as the locked object. A lock they pass gives `open`, and one they fail gives `lock` with its reason. To name someone else, you must be able to examine the map.

```sharp
> think worldway(Wilds, 4, 4, 0, n)/[worldway(Wilds, 4, 4, 0, n, reason)]
> &RANGER me=yes
> think worldway(Wilds, 2, 1, 0, n)/[worldway(Wilds, 2, 1, 0, n, state, me)]
```

Output:
```
wall/A fallen oak blocks the path.
lock/open
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [world functions](/reference/sharpmush-help/world-functions/#world-functions)

</nav>

