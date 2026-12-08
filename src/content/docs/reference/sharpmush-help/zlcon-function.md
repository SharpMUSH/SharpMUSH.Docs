---
title: "zlcon()"
description: "SharpMUSH documentation for zlcon()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "zlcon-function",
  "lookup": "zlcon()",
  "since": "1.0.0",
  "aliases": [
    "zlcon"
  ],
  "sections": []
}
-->
## zlcon()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`zlcon(<zone>[, <type>[, <separator>]])`

Gives lcon() of each object in `<zone>`, as one list with `<separator>` between the entries (a space when none is given). `<type>` is lcon()'s. An object whose contents you cannot list adds nothing. A `<zone>` that is not found gives `#-1 INVALID ZONE`.

zlcon() comes from RhostMUSH.

```sharp
> think zlcon(#20)
#52 #53
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LCON()](/reference/sharpmush-help/lcon-function/#lcon)
- [LZONE()](/reference/sharpmush-help/lzone-function/#lzone)
- [zones](/reference/sharpmush-help/zones/#zones)

</nav>

