---
title: "sceneinvite()"
description: "SharpMUSH documentation for sceneinvite()"
sidebar:
  hidden: true
---

## sceneinvite()

`sceneinvite(<scene>, <player>)`

Saves an invitation for the player and returns the scene id. It does not make them a member: [scenejoin()](/reference/sharpmush-help/scenejoin-function/#scenejoin) does that, using the invitation up. Until then the player may read the scene even when it is hidden, as its members may. A player who already has a seat in the scene is `#-1 That player already participates.`

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

