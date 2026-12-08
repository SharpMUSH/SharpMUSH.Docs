---
title: "wikifact()"
description: "SharpMUSH documentation for wikifact()"
sidebar:
  hidden: true
---

## wikifact()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wikifact(<page>)`
- `wikifact(<page>, <property>[, <delimiter>])`

With only a page, returns the properties the page has facts for. With a
property, returns that property's values. A value that names a page is
returned as that page's reference. A fact that names a page you may not
read is left out. The list is separated by spaces, or by `<delimiter>` if
you give one.

Set facts with `@wiki/fact <page>/<property>=<value>`.

### Example

```sharp
> think wikifact(fireball)
pf2e:level pf2e:tradition
> think wikifact(fireball, pf2e:tradition, |)
arcane|primal
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [WIKI()](/reference/sharpmush-help/wiki-function/#wiki)
- [wiki facts](/reference/sharpmush-help/wiki-facts/#wiki-facts)
- [WIKIQUERY()](/reference/sharpmush-help/wikiquery-function/#wikiquery)

</nav>

