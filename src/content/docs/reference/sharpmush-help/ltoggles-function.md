---
title: "ltoggles()"
description: "SharpMUSH documentation for ltoggles()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "ltoggles-function",
  "lookup": "ltoggles()",
  "since": "1.0.0",
  "aliases": [
    "ltoggles"
  ],
  "sections": []
}
-->
## ltoggles()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`ltoggles(<object>)`

ltoggles() returns the toggles `<object>` has that you may see, by RhostMUSH's names and in its order (see [toggles](/reference/sharpmush-help/toggles/#toggles)).

ltoggles() comes from RhostMUSH.

```sharp
> @create Box
> @toggle Box=MONITOR
> think ltoggles(Box)
MONITOR
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [hastoggle()](/reference/sharpmush-help/hastoggle-function/#hastoggle)
- [listtoggles()](/reference/sharpmush-help/listtoggles-function/#listtoggles)
- [lflags()](/reference/sharpmush-help/lflags-function/#lflags)
- [toggles](/reference/sharpmush-help/toggles/#toggles)

</nav>

