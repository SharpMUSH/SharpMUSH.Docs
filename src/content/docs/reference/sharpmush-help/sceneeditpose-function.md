---
title: "sceneeditpose()"
description: "SharpMUSH documentation for sceneeditpose()"
sidebar:
  hidden: true
---

## sceneeditpose()

`sceneeditpose(<pose id>, <editor>, <content>)`

Replaces the pose's content with a new version, recording `<editor>` as its last editor, and returns the pose id. Versions undone before the edit are dropped. An edit that cannot be made is `#-1` and the reason. Live scene views show the edit.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

