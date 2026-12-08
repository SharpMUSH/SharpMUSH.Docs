---
title: "@nspemit"
description: "SharpMUSH documentation for @nspemit"
sidebar:
  hidden: true
---

## @nspemit

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@nsemit[/room][/silent|/noisy][/noeval][/spoof] [<message>]`<br>
`@nslemit[/silent|/noisy][/noeval][/spoof] <message>`<br>
`@nspemit[/list][/port][/silent|/noisy][/noeval] <object>=<message>`<br>
`@nsprompt[/silent|/noisy][/noeval][/spoof] <object>=<message>`<br>
`@nsremit[/list][/silent|/noisy][/noeval][/spoof] <object>=<message>`<br>
`@nsoemit[/noeval][/spoof] [<room>/]<object> [<object>...]=<message>`<br>
`@nszemit[/silent|/noisy] <zone>=<message>`

These commands work like @emit, @lemit, @pemit, @prompt, @remit, @oemit, and @zemit, respectively, but will not include nospoof information if used by Wizards or someone with the Can_spoof @power. They are meant to be used by commands in the master room where the nospoof information is just useless noise. Each switch works as it does on the respective command; @nspemit has no `/contents` or `/spoof`. SharpMUSH also supports the privileged `/port` and `/port/list` forms on @nspemit.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@emit](/reference/sharpmush-help/emit-command/#emit)
- [@lemit](/reference/sharpmush-help/lemit-command/#lemit)
- [@pemit](/reference/sharpmush-help/pemit-command/#pemit)
- [@prompt](/reference/sharpmush-help/prompt-command/#prompt)
- [@remit](/reference/sharpmush-help/remit-command/#remit)
- [@oemit](/reference/sharpmush-help/oemit-command/#oemit)
- [@zemit](/reference/sharpmush-help/zemit-command/#zemit)
- [EMIT()](/reference/sharpmush-help/emit-function/#emit)
- [NSLEMIT()](/reference/sharpmush-help/nslemit-function/#nslemit)
- [PEMIT()](/reference/sharpmush-help/pemit-function/#pemit)
- [REMIT()](/reference/sharpmush-help/remit-function/#remit)
- [OEMIT()](/reference/sharpmush-help/oemit-function/#oemit)
- [ZEMIT()](/reference/sharpmush-help/zemit-function/#zemit)
- [PROMPT_NEWLINES](/reference/sharpmush-help/prompt_newlines/#prompt_newlines)

</nav>

