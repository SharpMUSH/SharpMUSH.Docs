---
title: "grid()"
description: "SharpMUSH documentation for grid()"
sidebar:
  hidden: true
---

## grid()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`grid(<list>[, <delimiter>[, <options>]])`

Short items, such as names, in as many columns as fit the width. *&lt;delimiter&gt;* splits *&lt;list&gt;*; a space when none is given. Each column is as wide as its longest item. The items run down each column, the way `ls` lists files, or across each row with `across`. In the web portal the columns follow the width of the page.

Options (the last argument, which may be empty):
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders). They set the border of every box and rule inside that names none.
- `"theme":"<theme>"` - colours for the layout and everything inside it; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"width":<n>` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"gap":<n>` - spaces between the columns. Two by default.
- `"across":true` - fill each row before the next.
- `"template":"<rows>"` - regions to fill instead of columns, as [AREAS()](/reference/sharpmush-help/areas-function/#areas) takes them: the items fill the regions in the order their names first appear. An item with no region left is `#-1 NO SUCH AREA`.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples
```sharp
> think grid(Mannaz Raya Tomas Ilse Quill Ottoline Bram,,{{"width":32}})
Mannaz    Ilse      Bram
Raya      Quill
Tomas     Ottoline
> think grid(Mannaz Raya Tomas Ilse Quill Ottoline Bram,,{{"width":32,"across":true}})
Mannaz    Raya      Tomas
Ilse      Quill     Ottoline
Bram
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [BULLETS()](/reference/sharpmush-help/bullets-function/#bullets)
- [DATATABLE()](/reference/sharpmush-help/datatable-function/#datatable)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

