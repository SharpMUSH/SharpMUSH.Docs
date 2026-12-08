---
title: "sceneaddmember()"
description: "SharpMUSH documentation for sceneaddmember()"
sidebar:
  hidden: true
---

## sceneaddmember()

`sceneaddmember(<scene>, <player>, <role>)`

Adds the player to the scene with `<role>`, or changes their role, keeping their focus and persona, and returns the player's dbref. `owner`, `gm` and `participant` take a seat; when the scene's player cap has none left the result is `#-1 This scene has reached its player cap.`

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

