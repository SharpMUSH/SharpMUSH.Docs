---
title: "worlddraw()"
description: "SharpMUSH documentation for worlddraw()"
sidebar:
  hidden: true
---

## worlddraw()

`worlddraw(<map>, <x>, <y>[, <z>[, <radius>[, <mark>]]])`

Draws the places within `<radius>` steps of a place as text, one character each, with north at the top and one row per line. `<radius>` is 3 by default and at most 20. A place shows its type's ``MAP`LEGEND`<type>`CHAR``; without one, its icon if that is one or two characters; otherwise the first letter of its label. A place with nothing painted is a space. `<mark>`, if given, is drawn at the centre.

A hex map draws its columns two characters apart, each half a row above the one to its left, so a row of places takes two lines. A pointy hex map draws one row per line, each row one character to the right of the row below it.

```sharp
> think worlddraw(Wilds, 1, 1, 0, 1, @)
> @world/paint Steppe/-2,-2:2,2=grass
> think worlddraw(Steppe, 0, 0, 0, 1, @)
```

Output:
```
OOO
O@O
OOO
Painted 25 places as grass.
  G
G   G
  @
G   G
  G
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [world functions](/reference/sharpmush-help/world-functions/#world-functions)

</nav>

