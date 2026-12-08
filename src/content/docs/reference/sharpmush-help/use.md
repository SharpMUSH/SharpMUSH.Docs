---
title: "use"
description: "SharpMUSH documentation for use"
sidebar:
  hidden: true
---

## use

<p class="help-since">Since SharpMUSH 0.9.0</p>

`use <object>`

This command attempts to "use" `<object>`. If you do not pass `<object>`'s @lock/use, the UFAIL/OUFAIL/AUFAIL attributes are triggered.

If you pass the lock, you will see `<object>`'s USE attribute, and others in your location will see `<object>`'s OUSE. Depending on `<object>`'s CHARGES attribute, one of `<object>`'s AUSE or RUNOUT attributes will be triggered - see [@charges](/reference/sharpmush-help/charges-command/#charges) for more information.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@ause](/reference/sharpmush-help/ause-command/#ause)
- [@charges](/reference/sharpmush-help/charges-command/#charges)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [@aufail](/reference/sharpmush-help/aufail-command/#aufail)

</nav>

