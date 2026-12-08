---
title: "scenemember()"
description: "SharpMUSH documentation for scenemember()"
sidebar:
  hidden: true
---

## scenemember()

`scenemember(<scene>, <player>[, <field>])`

One field of a player's membership; `role` when no field is given. The others are `showas` (their name in the scene, empty for their own), `current` (1 when the scene is their focus), `grantedat` (when they joined, in UTC milliseconds) and `name`. Anything else is `#-1 UNKNOWN MEMBER FIELD`, and a player who is not a member is `#-1 NOT FOUND`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions)

</nav>

