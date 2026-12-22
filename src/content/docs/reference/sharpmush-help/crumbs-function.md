---
title: "crumbs()"
description: "SharpMUSH documentation for crumbs()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "crumbs-function",
  "lookup": "crumbs()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "crumbs() examples"
    }
  ]
}
-->
## crumbs()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`crumbs(<item1>[, ... <itemN>])`

Where a reader is, as the path to it: `Wiki > Rules > Combat`, the last item the page they are on. Any item may be a [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink) that goes back to that place; a client that cannot click it shows its text, so text that names the place reads well everywhere. Empty items are left out. [LCRUMBS()](/reference/sharpmush-help/lcrumbs-function/#lcrumbs) takes the items as one list.

A UTF-8 terminal and the portal separate the items with an angle quote. A trail too wide for the reader keeps its first and last items and draws the ones between as an ellipsis (`...` without UTF-8). A screen reader hears `Wiki, Rules, Combat, current page`. The web portal draws a breadcrumb bar.

To give the trail options, such as a `"class"` for the portal's stylesheet, use [LCRUMBS()](/reference/sharpmush-help/lcrumbs-function/#lcrumbs): crumbs() takes any number of items, so it has no place for them.

- [crumbs() examples](/reference/sharpmush-help/crumbs-function/#examples): plain items and items that are links

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LCRUMBS()](/reference/sharpmush-help/lcrumbs-function/#lcrumbs)
- [PAGER()](/reference/sharpmush-help/pager-function/#pager)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Examples

```sharp
> think crumbs(Wiki,Rules,Combat)
Wiki > Rules > Combat
> think crumbs(cmdlink(Wiki,+wiki),cmdlink(Rules,+wiki Rules),Combat)
Wiki > Rules > Combat
```
