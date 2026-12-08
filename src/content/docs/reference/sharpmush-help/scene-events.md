---
title: "Scene Events"
description: "SharpMUSH documentation for Scene Events"
sidebar:
  hidden: true
---

## Scene Events
- **scene\`status** (*scene*, *status*, *previous*)
- Triggered by the Scene plugin when a scene is made or its status changes: `@scene/create` and scenecreate() make one, and `@scene/set <id>/status=` or sceneset() change it, which is how `+scene/start`, `/pause` and `/finish` do it. *&lt;scene&gt;* is the scene's id, *&lt;status&gt;* its status now (new, active, paused, finished or cancelled as the scene package uses them), and *&lt;previous&gt;* its status before, empty for a scene just made. Setting the status it already has triggers nothing. %# is whoever made the scene or changed it. Only raised while the Scene plugin is loaded.

### Example
```sharp
&SCENE`STATUS #9=@if strmatch(%<status>,active)={@cemit Public=Scene %<scene> has started: [scene(%<scene>,title)]}
```

- **scene\`change** (*scene*, *key*, *previous*)
- Triggered by the Scene plugin when `@scene/set <id>/<key>=` or sceneset() changes any key of a scene but its status, which has scene\`status, and its plot, which links the scene to a plot rather than setting a key: its time (`scheduledfor`), title, room, whether it is public, or a detail. `+scene/schedule`, `/reschedule` and `/title` change keys this way. *&lt;key&gt;* is the key's name in lower case, and *&lt;previous&gt;* what it held before, empty when it was unset: a time in milliseconds since 1970, a flag as 1 or 0, a room or owner as its dbref. Read the new value with `scene(<scene>,<key>)`. Setting a key to what it already holds triggers nothing. %# is whoever changed it. Only raised while the Scene plugin is loaded.

### Example
```sharp
&SCENE`CHANGE #9=@if strmatch(%<key>,scheduledfor)={@cemit Public=Scene %<scene> now starts [convsecs(div(scene(%<scene>,scheduledfor),1000))].}
```
