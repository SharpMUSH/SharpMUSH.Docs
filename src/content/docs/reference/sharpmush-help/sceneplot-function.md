---
title: "sceneplot()"
description: "SharpMUSH documentation for sceneplot()"
sidebar:
  hidden: true
---

## sceneplot()

`sceneplot(<op>, <plot>[, <id>])`

Works on plots and returns the plot's id. `<op>` is one of:

- `create` or `update`: `<plot>` is `<title>|<description>|<owner>`. With `<id>`, the plot of that id is changed; without it, a new plot is made.
- `link`, `unlink`: `<plot>` is a plot id and `<id>` a scene id, which is filed under the plot or taken out of it. A missing plot or scene is `#-1 NOT FOUND`.

Any other `<op>` is `#-1 BAD ARGUMENT FORMAT TO SCENEPLOT`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions)
- [scene type functions](/reference/sharpmush-help/scene-type-functions/#scene-type-and-detail-functions)

</nav>


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions)

</nav>

