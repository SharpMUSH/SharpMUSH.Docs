---
title: "wikilist()"
description: "SharpMUSH documentation for wikilist()"
sidebar:
  hidden: true
---

## wikilist()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wikilist()`
- `wikilist(<namespace>)`

Returns a space-separated list of wiki page references, optionally restricted
to one namespace. Main-namespace pages appear as their slug; other pages as
`namespace:slug`; both forms are valid inputs to [WIKI()](/reference/sharpmush-help/wiki-function/#wiki) and `@wiki`.

A page reference is its canonical slug, which does not change between locales,
so this list is the same whatever your `LOCALE` is. Pass a reference from it to
[WIKI()](/reference/sharpmush-help/wiki-function/#wiki) with a locale to read that page's translation. Listed private pages
are in it too, though only their members read them.

### Example

```sharp
> think wikilist(help)
help:markdown_guide
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WIKI()](/reference/sharpmush-help/wiki-function/#wiki)
- [WIKISEARCH()](/reference/sharpmush-help/wikisearch-function/#wikisearch)
- [wiki](/reference/sharpmush-help/wiki/#wiki)
- [WIKICATEGORY()](/reference/sharpmush-help/wikicategory-function/#wikicategory)
- [WIKIRECENT()](/reference/sharpmush-help/wikirecent-function/#wikirecent)

</nav>

