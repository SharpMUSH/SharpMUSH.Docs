---
title: "toggle()"
description: "SharpMUSH documentation for toggle()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "toggle-function",
  "lookup": "toggle()",
  "since": "1.0.0",
  "aliases": [
    "toggle"
  ],
  "sections": []
}
-->
## toggle()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`toggle(<object>, [!]<toggle> [[!]<toggle> ...])`

toggle() sets or clears toggles on `<object>` as `@toggle` does, without its messages, and returns nothing (see [toggles](/reference/sharpmush-help/toggles/#toggles)). A name that is no toggle is reported to you.

toggle() comes from RhostMUSH.

```sharp
> @create Box
> think toggle(Box,MONITOR)[hastoggle(Box,MONITOR)]
1
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@toggle](/reference/sharpmush-help/toggle-command/#toggle)
- [set()](/reference/sharpmush-help/set-function/#set)
- [toggles](/reference/sharpmush-help/toggles/#toggles)

</nav>

