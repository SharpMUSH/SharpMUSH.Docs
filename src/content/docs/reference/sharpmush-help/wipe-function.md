---
title: "wipe()"
description: "SharpMUSH documentation for wipe()"
sidebar:
  hidden: true
---

## wipe()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`wipe(<object>[/<attribute pattern>])`

  This function is equivalent to @wipe, and attempts to wipe all the attributes on `<object>` whose names match `<attribute pattern>`, or "**" (every attribute, including those inside attribute trees) if no pattern is given. It returns nothing. Like @wipe, this function will destroy entire attribute trees; to safely remove a single attribute, use attrib_set() instead.

  If you do not control `<object>`, it tells you why, as @wipe does, and returns `#-1 PERMISSION DENIED: NOT CONTROLLED`.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@wipe](/reference/sharpmush-help/wipe-command/#wipe)
- [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set)
- [SET()](/reference/sharpmush-help/set-function/#set)
- [SETTING-ATTRIBUTES](/reference/sharpmush-help/setting-attributes/#setting-attributes)

</nav>

