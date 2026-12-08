---
title: "@undestroy"
description: "SharpMUSH documentation for @undestroy"
sidebar:
  hidden: true
---

## @undestroy

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@undestroy <object>`

When an object has been marked for destruction using @destroy, this command spares it from destruction, removing the GOING and GOING_TWICE flags. You must control `<object>`. `<object>`'s @startup is triggered when it is spared.

If `<object>`'s owner is marked for destruction, they will also be spared.

If `<object>` is a player and the 'destroy_possessions' @config option is on, all objects he owns will also be undestroyed. If `<object>` is a room, all exits in the room will also be undestroyed. If `<object>` is an exit and its source room is marked for destruction, it will be undestroyed.

@unrecycle is an alias for @undestroy.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)
- [@recover](/reference/sharpmush-help/recover-command/#recover)
- [GOING](/reference/sharpmush-help/going/#going)
- [@startup](/reference/sharpmush-help/startup-command/#startup)

</nav>

