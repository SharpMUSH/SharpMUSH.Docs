---
title: "grid()"
description: "SharpMUSH documentation for grid()"
sidebar:
  hidden: true
---

## grid()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`grid(<list>[, <delimiter>[, <options>]])`

Short items, such as names, in as many columns as fit the width. *&lt;delimiter&gt;* splits *&lt;list&gt;*; a space when none is given. The columns share the whole width. The items run down each column, or across each row with `across`. In the web portal the columns follow the width of the page.

Options (the last argument, which may be empty):
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders). For every box and rule inside.
- `"theme":"<theme>"` - colours for the layout and everything inside it; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"width":<n>` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"gap":<n>` - spaces between the columns. Two by default.
- `"across":true` - fill each row before the next.
- `"fill":false` - columns no wider than their longest items.
- `"template":"<rows>"` - regions to fill instead of columns, as [AREAS()](/reference/sharpmush-help/areas-function/#areas) takes them, in the order their names first appear. An item with no region left is `#-1 NO SUCH AREA`.
- `"class":"<names>"` and `"id":"<name>"` - see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples
```sharp
> think grid(Mannaz Raya Tomas Ilse Quill Ottoline Bram,,{{"width":32}})
Mannaz     Ilse       Bram
Raya       Quill
Tomas      Ottoline
> think grid(Mannaz Raya Tomas Ilse Quill Ottoline Bram,,{{"width":32,"across":true}})
Mannaz     Raya       Tomas
Ilse       Quill      Ottoline
Bram
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [BULLETS()](/reference/sharpmush-help/bullets-function/#bullets)
- [DATATABLE()](/reference/sharpmush-help/datatable-function/#datatable)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

