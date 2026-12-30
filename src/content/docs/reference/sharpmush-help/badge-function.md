---
title: "badge()"
description: "SharpMUSH documentation for badge()"
sidebar:
  hidden: true
---

## badge()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`badge(<text>[, <kind>])`

*&lt;text&gt;* in brackets, coloured for its kind: `ok`, `warn`, `error`, `info` (the default) or `muted`. For a status beside a name or in a table cell. Each reader sees the kinds in their own theme's success, warning, error, info and muted colours. A reader without a theme sees `layout_theme`'s colours when the game sets it, and otherwise green, yellow, red, cyan and grey. The web portal draws a badge as a rounded pill in its colour, without the brackets, and a screen reader is sent the text without them.

### Example
```sharp
> think Mannaz [badge(Online,ok)] Raya [badge(Away,muted)]
Mannaz [Online] Raya [Away]
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ANSI()](/reference/sharpmush-help/ansi-function/#ansi)
- [NOTICE()](/reference/sharpmush-help/notice-function/#notice)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [TONE()](/reference/sharpmush-help/tone-function/#tone)

</nav>

