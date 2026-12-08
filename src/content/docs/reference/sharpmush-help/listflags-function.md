---
title: "listflags()"
description: "SharpMUSH documentation for listflags()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "listflags-function",
  "lookup": "listflags()",
  "since": "0.9.0",
  "aliases": [
    "listflags"
  ],
  "sections": []
}
-->
## listflags()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`listflags()`

listflags() returns every flag you may see, sorted by name, each written as its name and its letter in parentheses. Disabled flags are left out; a dark flag is listed only to God, and an mdark one only to those who may see all.

listflags() comes from RhostMUSH. lflags() with no argument lists the names alone.

```sharp
> think first(listflags())
ABODE(A)
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [lflags()](/reference/sharpmush-help/lflags-function/#lflags)
- [@flag](/reference/sharpmush-help/flag-command/#flag)
- [listtoggles()](/reference/sharpmush-help/listtoggles-function/#listtoggles)

</nav>

