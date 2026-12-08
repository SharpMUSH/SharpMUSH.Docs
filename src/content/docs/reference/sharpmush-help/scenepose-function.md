---
title: "scenepose()"
description: "SharpMUSH documentation for scenepose()"
sidebar:
  hidden: true
---

## scenepose()

`scenepose(<scene>, <pose id>[, <field>])`

One field of a pose; `content` when no field is given. Leave `<scene>` empty to find the pose by its id alone. A pose that is in another scene is `#-1 NOT FOUND`.

- `content`: the pose as it was written, colours and layout kept; `markup`: the same pose, serialised
- `id`, `scene`, `type`, `source`, `tags` (separated by spaces)
- `author`, `origin`, `lasteditor`: dbrefs
- `authorname`, `originname`, `lasteditorname`, `showas`: names
- `createdat`, `lasteditedat`: UTC milliseconds
- `deleted`: 1 or 0; `editcount`: how many versions it has, 1 when never edited
- `edits`: the ids of its versions, oldest first, separated by spaces: every version the game's retention has kept
- any other key set with [scenesetpose()](/reference/sharpmush-help/scenesetpose-function/#scenesetpose)

Anything else is `#-1 UNKNOWN POSE FIELD`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions)

</nav>

