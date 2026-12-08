---
title: "@zemit"
description: "SharpMUSH documentation for @zemit"
sidebar:
  hidden: true
---

## @zemit

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@zemit[/silent|/noisy] <zone>=<message>`

Emits a message to all rooms in `<zone>`. You must have control `<zone>` in order to use this command.

The `/silent` switch suppresses the confirmation message, and `/noisy` causes it to be shown. With neither switch, the silent_pemit @config option determines whether or not the message is shown. The confirmation message is only shown if you are not in a room which would receive `<message>`.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@nspemit](/reference/sharpmush-help/nspemit-command/#nspemit)
- [ZEMIT()](/reference/sharpmush-help/zemit-function/#zemit)
- [ZONE()](/reference/sharpmush-help/zone-function/#zone)
- [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho)
- [zones](/reference/sharpmush-help/zones/#zones)
- [NSZEMIT()](/reference/sharpmush-help/zemit-function/#zemit)

</nav>

