---
title: "scene()"
description: "SharpMUSH documentation for scene()"
sidebar:
  hidden: true
---

## scene()

`scene(<id>[, <field>])`

One field of a scene; `status` when no field is given.

- `status`, `id`, `posecount`
- `public`, `istemp`: 1 or 0
- `hidden`: 1 for a private scene that is invite-only, finished or cancelled
- `scheduledfor`, `startedat`, `lastactivityat`: UTC milliseconds; `scheduledfor` is empty when the scene has no time
- `owner`, `starter`: dbrefs; `ownername`, `startername`: names
- `room`: the room's objid, to compare with [objid()](/reference/sharpmush-help/objid-function/#objid) of [loc()](/reference/sharpmush-help/loc-function/#loc); `roomname`: its name
- `joinpolicy`: `open` unless set; `playercap`: 0 (no cap) unless set
- `invited`: the dbrefs of the players invited who have not joined, lowest first
- `details`: the keys of the details the scene has a value for, the game's in their order and then any others, leaving out hidden ones
- `tags`: every tag the scene's poses carry, once each, deleted poses left out
- `cast`: every name the scene's poses are shown under, once each: a pose's persona, or its author's name when it has none; deleted poses left out

Any other key the scene holds, such as `title` or `summary` (the pitch), reads as its text. A detail the game defines reads empty while it is unset. Anything else, an unset `title` included, is `#-1 UNKNOWN SCENE FIELD`.

```sharp
> think scene(12, title)
```

Output: Harbour Night

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions)

</nav>

