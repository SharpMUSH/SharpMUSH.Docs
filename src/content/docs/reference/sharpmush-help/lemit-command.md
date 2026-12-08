---
title: "@lemit"
description: "SharpMUSH documentation for @lemit"
sidebar:
  hidden: true
---

## @lemit

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@lemit[/<switch>] <message>`

Emits a message to the outermost container object. For example, if you are carrying a bird, and are inside a vehicle which is in room #10, and you force the bird to @lemit "Cheep", everyone in room #10 will hear "Cheep". This command is the same as "@emit/room".

With the `/silent` switch, no confirmation message is shown. With `/noisy`, it is. If neither is given, the silent_pemit option determines if it is shown.<br>
The `/noeval` switch prevents `<message>` from being evaluated.<br>
The `/spoof` switch causes nospoof notifications to show the enactor's dbref instead of the executor's dbref, and requires control over the enactor or the Can_spoof power.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@remit](/reference/sharpmush-help/remit-command/#remit)
- [@nspemit](/reference/sharpmush-help/nspemit-command/#nspemit)
- [@nsprompt](/reference/sharpmush-help/nspemit-command/#nspemit)
- [\](/reference/sharpmush-help/emit-command/#emit)
- [LEMIT()](/reference/sharpmush-help/nslemit-function/#nslemit)

</nav>

