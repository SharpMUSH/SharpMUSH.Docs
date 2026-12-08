---
title: "sceneundo()"
description: "SharpMUSH documentation for sceneundo()"
sidebar:
  hidden: true
---

## sceneundo()

`sceneundo(<pose id>)`<br>
`sceneredo(<pose id>)`

`sceneundo()` shows the pose's version before the current one again, and `sceneredo()` the one after it. Each returns the pose id, or the reason when there is no such version, such as `Already at the oldest version.` Live scene views show the change. [scenepose()](/reference/sharpmush-help/scenepose-function/#scenepose) lists the versions as its `edits` field.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

