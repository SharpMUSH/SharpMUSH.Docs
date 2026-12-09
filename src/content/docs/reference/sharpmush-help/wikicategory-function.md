---
title: "wikicategory()"
description: "SharpMUSH documentation for wikicategory()"
sidebar:
  hidden: true
---

## wikicategory()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wikicategory(<category>)`

Returns a space-separated list of the references of the published pages in a
category, its subcategories (pages in the `category` namespace) included. The
name is matched the way the portal matches it, so `Places of Note`,
`places of note` and `places_of_note` name one category, and a leading
`category:` is accepted. Categories belong to the page, not to a translation,
so the list is the same whatever your `LOCALE` is. A listed private page is in
it for everyone its namespace and categories admit; see [wiki listed pages](/reference/sharpmush-help/wiki-administration/#listed-private-pages).

The other direction, the categories one page is in, is `wiki(<page>, categories)`.
Set them with `@wiki/category <page>=<name>, <name>`.

### Example

```sharp
> think wikicategory(Help)
help:markdown_guide
> think wiki(help:markdown_guide, categories)
help
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WIKI()](/reference/sharpmush-help/wiki-function/#wiki)
- [WIKILIST()](/reference/sharpmush-help/wikilist-function/#wikilist)
- [wiki](/reference/sharpmush-help/wiki/#wiki)
- [wiki categories](/reference/sharpmush-help/wiki-categories/#wiki-categories)

</nav>

