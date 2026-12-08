---
title: "lzone()"
description: "SharpMUSH documentation for lzone()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "lzone-function",
  "lookup": "lzone()",
  "since": "1.0.0",
  "aliases": [
    "lzone"
  ],
  "sections": []
}
-->
## lzone()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`lzone(<object>[, <page>[, <objid>]])`

Lists the objects in `<object>` when it is a zone with any, and otherwise the zones `<object>` is in, its first zone first. You must be able to examine `<object>`; if you cannot, or it is not found, lzone() gives `#-1`.

- A `<page>` from 1 gives that page of 400 entries.
- `l` gives the number of pages and the number of entries.
- `~<first>-<count>` gives `<count>` entries starting at the `<first>`.
- A true `<objid>` writes each entry as an objid.

lzone() comes from RhostMUSH.

```sharp
> think lzone(#31) / [lzone(#20,l)] / [lzone(#20,~2-1)]
#20 #21 / 1 2 / #40
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@chzone several zones](/reference/sharpmush-help/chzone-command/#several-zones)
- [ZCHILDREN()](/reference/sharpmush-help/zchildren-function/#zchildren)
- [ZONE()](/reference/sharpmush-help/zone-function/#zone)
- [zones](/reference/sharpmush-help/zones/#zones)
- [ZLCON()](/reference/sharpmush-help/zlcon-function/#zlcon)
- [ZONECMD()](/reference/sharpmush-help/zonecmd-function/#zonecmd)
- [ZSEARCH()](/reference/sharpmush-help/zsearch-function/#zsearch)

</nav>

