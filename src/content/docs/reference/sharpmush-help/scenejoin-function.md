---
title: "scenejoin()"
description: "SharpMUSH documentation for scenejoin()"
sidebar:
  hidden: true
---

## scenejoin()

`scenejoin(<scene>, <player>)`

Makes the player a member, as `owner` when they own the scene and `participant` otherwise, and returns the scene id. Joining uses up their invitation, and a player who already has a seat stays as they are. It is refused:

- for a private scene that is invite-only, finished or cancelled, unless they own it, are invited, or are already listed in it: `#-1 NOT FOUND`
- for an `invite-only` scene, unless they own it or are invited: `#-1 This scene is invite-only. Ask its owner for an invitation.`
- when every seat is taken: `#-1 This scene has reached its player cap.`

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

