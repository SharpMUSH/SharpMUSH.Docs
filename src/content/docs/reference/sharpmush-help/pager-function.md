---
title: "pager()"
description: "SharpMUSH documentation for pager()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "pager-function",
  "lookup": "pager()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "pager() examples"
    }
  ]
}
-->
## pager()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`pager(<page>, <pages>[, <previous>[, <next>[, <output delimiter>[, <options>]]]])`

The line under a long listing: `Page 3 of 7` between *&lt;previous&gt;* and *&lt;next&gt;*, which are whatever the code writes for the pages either side, usually a [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink) or the command to type. An empty one is left out, as on the first and last pages. *&lt;page&gt;* and *&lt;pages&gt;* are whole numbers from 1, *&lt;page&gt;* no more than *&lt;pages&gt;*, or it returns `#-1 ARGUMENT OUT OF RANGE`.

Given *&lt;output delimiter&gt;*, even an empty one, it returns the three parts as a list split by it instead of a line, for the code to place with [ELEMENTS()](/reference/sharpmush-help/elements-function/#elements) or [EXTRACT()](/reference/sharpmush-help/extract-function/#extract). Left empty with *&lt;options&gt;* after it, it draws the line. *&lt;options&gt;* takes `"width"`, `"theme"`, `"class"` and `"id"`, as the other layout functions do; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

A screen reader hears the count first, then each of the others on its own line. The web portal draws them as buttons either side of the count.

- [pager() examples](/reference/sharpmush-help/pager-function/#examples): with commands, with a link, as a list, out of range

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CRUMBS()](/reference/sharpmush-help/crumbs-function/#crumbs)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Examples

```sharp
> think pager(3,7,< +bb/page 2,+bb/page 4 >)
< +bb/page 2  Page 3 of 7  +bb/page 4 >
> think pager(1,7,,cmdlink(Next,+bb/page 2))
Page 1 of 7  Next
> think pager(3,7,Prev,Next,|)
Prev|Page 3 of 7|Next
> think pager(8,7)
#-1 ARGUMENT OUT OF RANGE
```
