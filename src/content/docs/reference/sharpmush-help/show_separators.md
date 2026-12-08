---
title: "SHOW_SEPARATORS"
description: "SharpMUSH documentation for SHOW_SEPARATORS"
sidebar:
  hidden: true
---

## SHOW_SEPARATORS

**Flag: SHOW_SEPARATORS (players)**

A player set SHOW_SEPARATORS sees each marked list separator in what they are shown in reverse video, in a terminal and in the portal, so a marked `|` stands out from a typed one. Nobody else's output changes. See [list separators](/reference/sharpmush-help/list-separators/#list-separators).

```sharp
> @set me=SHOW_SEPARATORS
> think a|b%*<|>c
```

Output: `a|b|c`, with the second `|` in reverse video.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [list separators](/reference/sharpmush-help/list-separators/#list-separators)
- [decompose()](/reference/sharpmush-help/decompose-function/#decompose)

</nav>

