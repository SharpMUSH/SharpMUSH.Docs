---
title: "@restart"
description: "SharpMUSH documentation for @restart"
sidebar:
  hidden: true
---

## @restart

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@restart <object>`<br>
`@restart/all`

This command halts `<object>` (as described in @halt), and then triggers the STARTUP attribute on the object, if set. If `<object>` is a player, it affects the player and all of their objects. Players can use `@restart me` to restart their own objects. The `/all` switch halts all objects (see @allhalt) and restarts them, and can only be used by a wizard.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@halt](/reference/sharpmush-help/halt-command/#halt)
- [@startup](/reference/sharpmush-help/startup-command/#startup)
- [@shutdown](/reference/sharpmush-help/shutdown-command/#shutdown)
- [HALTED](/reference/sharpmush-help/halt/#halt)

</nav>

