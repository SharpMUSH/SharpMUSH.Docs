---
title: "sceneuninvite()"
description: "SharpMUSH documentation for sceneuninvite()"
sidebar:
  hidden: true
---

## sceneuninvite()

`sceneuninvite(<scene>, <player>)`

Withdraws the player's invitation and returns the scene id. On an `invite-only` scene it also takes back their RSVP or watch, which no longer lets them in; a player who joined keeps their seat. A player with none of these is `#-1 That player has no invitation.`

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

