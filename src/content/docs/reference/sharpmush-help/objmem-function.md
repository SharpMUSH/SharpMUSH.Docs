---
title: "objmem()"
description: "SharpMUSH documentation for objmem()"
sidebar:
  hidden: true
---

## objmem()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`objmem(<object>)`

  Returns how many bytes `<object>` holds: its name, each attribute's name and value (colour counts as the ANSI codes that draw it), and each lock's name and key, counted as UTF-8. The box below holds its name (3 bytes), then NOTE (4) and its value (13). You must be able to examine `<object>`; otherwise it returns `#-1 PERMISSION DENIED: CANNOT EXAMINE`.

```sharp
> @create Box
> think objmem(Box)
3
> &NOTE Box=Hello, world.
> think objmem(Box)
20
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [PLAYERMEM()](/reference/sharpmush-help/playermem-function/#playermem)
- [SIZE()](/reference/sharpmush-help/size-function/#size)
- [PLAYMEM()](/reference/sharpmush-help/playmem-function/#playmem)

</nav>

