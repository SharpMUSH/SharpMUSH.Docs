---
title: "Layout Names"
description: "SharpMUSH documentation for Layout Names"
sidebar:
  hidden: true
---

## Layout Names

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


The layout functions that draw a block from JSON options take `"class"` and `"id"` options: box(), card(), rule(), flex(), fields(), tree(), grid(), areas(), bullets(), gauge(), details(), steps(), timeline(), tabs(), gallery(), datatable(), chart(), graph(), video(), form(), callout(), stat(), pager() and figure() (and their `l` forms, lcrumbs() included). image() takes them too, on the picture. when(), tip() and copy() mark text rather than draw a block, and take none. They are names a stylesheet in the portal can find a block by: a Custom portal theme's, or a package's. `"class":"sheet wide"` gives it the classes `ms-c-sheet` and `ms-c-wide`, and `"id":"abilities"` the id `ms-id-abilities`, on the element the portal draws it as. Each name starts with a letter and holds letters, digits, `-` and `_`; a block takes eight classes at most. Telnet clients and screen readers ignore them. An areas() region is also its grid area, so `.ms-c-sheet .ms-areas { grid-template-areas: "head" "main" "side"; grid-template-columns: 1fr; }` stacks a sheet's regions.

```sharp
> think card(15,Strength,,{{"class":"ability","id":"str","width":20}})
+===< Strength >===+
| 15               |
+==================+
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [CARD()](/reference/sharpmush-help/card-function/#card)

</nav>

