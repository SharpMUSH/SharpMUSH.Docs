---
title: "@remit"
description: "SharpMUSH documentation for @remit"
sidebar:
  hidden: true
---

## @remit

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@remit[/switches] <object>=<message>`

Sends the message to all contents of `<object>`, which can be a room, thing, or player. The message is also sent to the `<object>` itself. (The TinyMUSH equivalent is `@pemit/contents`).

The `/silent` switch stops the remitter from getting feedback if they're in a different location than the target.<br>
The `/noisy` switch always gives feedback to the remitter if they are not in the target location.<br>
(Without `/silent` or `/noisy`, the silent_pemit config option is used to determine noisiness.)<br>
The `/list` switch will send the message to the contents of multiple objects at the same time. The `<object>` argument is treated as a space-separated list of targets.<br>
The `/spoof` switch causes nospoof notifications to show the enactor's dbref instead of the executor's dbref, and requires control over the enactor or the Can_spoof power.<br>
The `/noeval` switch causes `<message>` to not be evaluated.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@emit](/reference/sharpmush-help/emit-command/#emit)
- [@pemit](/reference/sharpmush-help/pemit-command/#pemit)
- [@oemit](/reference/sharpmush-help/oemit-command/#oemit)
- [SPOOFING](/reference/sharpmush-help/spoofing/#spoofing)
- [NOSPOOF](/reference/sharpmush-help/nospoof/#nospoof)
- [CONTROL](/reference/sharpmush-help/control/#control)
- [NSREMIT()](/reference/sharpmush-help/remit-function/#remit)

</nav>

