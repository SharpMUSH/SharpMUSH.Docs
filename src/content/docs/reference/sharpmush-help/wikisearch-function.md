---
title: "wikisearch()"
description: "SharpMUSH documentation for wikisearch()"
sidebar:
  hidden: true
---

## wikisearch()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wikisearch(<text>)`

Returns a space-separated list of page references whose title or content
contains *&lt;text&gt;* (case-insensitive), in any locale the page has been
translated into. `*` and `?` in *&lt;text&gt;* are wildcards, matched anywhere in the
title or content: `wikisearch(home*)` finds what `wikisearch(home)` does. Each page appears once however many of its locales matched.
Unpublished pages and unpublished translations are never returned. A listed
private page matches by its title only, unless you are one of its members.
Limited to the first 100 matches.

### Example

```sharp
> think wikisearch(combat)
combat_primer house_rules
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WIKI()](/reference/sharpmush-help/wiki-function/#wiki)
- [WIKILIST()](/reference/sharpmush-help/wikilist-function/#wikilist)
- [wiki](/reference/sharpmush-help/wiki/#wiki)

</nav>

