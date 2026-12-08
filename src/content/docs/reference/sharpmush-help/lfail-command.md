---
title: "@lfail"
description: "SharpMUSH documentation for @lfail"
sidebar:
  hidden: true
---

## @lfail
`@lfail <object>[=<message>]`<br>
`@olfail <object>[=<message>]`<br>
`@alfail <object>[=<action list>]`

These attributes contain the message shown to objects who try to leave `<object>` and fail, the message shown to others inside `<object>` when someone fails to leave, and the actions to be taken by `<object>` when someone attempts to leave it and fails.

Such a failure usually occurs because `<object>` is set NO_LEAVE, or because the person trying to leave does not pass `<object>`'s @lock/leave.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [leave](/reference/sharpmush-help/leave/#leave)
- [@leave](/reference/sharpmush-help/leave-command/#leave)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

