---
title: "wikiquery()"
description: "SharpMUSH documentation for wikiquery()"
sidebar:
  hidden: true
---

## wikiquery()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wikiquery(<condition>[, <condition>...])`

Returns a space-separated list of the references of the published pages
whose facts meet every condition. You can give up to four fact conditions,
written as `@wiki/query` takes them (see [wiki fact conditions](/reference/sharpmush-help/wiki-facts/#conditions)), plus:

- `category=<name>`: the page is in that category.
- `namespace=<name>`: the page is in that namespace.
- `sort=<property>`: order the pages by any property but a page.
- `order=desc`: highest first.

`show=` is refused: read a page's values with `wikifact()`. A page you may
not read is left out, and at most 1000 pages are returned. A condition the
wiki cannot answer returns `#-1 INVALID WIKI QUERY`. Until the fact index
is built, the result is `#-1 WIKI INDEX BUILDING`.

### Example

```sharp
> think wikiquery(pf2e:tradition=arcane, pf2e:level=1..3)
main:shield main:fireball
> think wikiquery(category=Spells, pf2e:class=Wizard)
main:shield
> think wikiquery(pf2e:tradition=arcane, sort=pf2e:level, order=desc)
main:fireball main:magic_missile main:shield
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WIKIFACT()](/reference/sharpmush-help/wikifact-function/#wikifact)
- [wiki fact queries](/reference/sharpmush-help/wiki-facts/#queries)
- [wiki facts](/reference/sharpmush-help/wiki-facts/#wiki-facts)

</nav>

