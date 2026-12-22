---
title: "areas()"
description: "SharpMUSH documentation for areas()"
sidebar:
  hidden: true
---

## areas()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`areas(<options>, <template>, <name1>, <block1>[, ... <nameN>, <blockN>])`

Blocks in the named regions of *&lt;template&gt;*, as a page lays out a sheet: `|` splits the rows and spaces the regions; a repeated name spans those cells. Each block may be any layout, a [CARD()](/reference/sharpmush-help/card-function/#card) included. The portal draws a grid; a telnet client rows and columns, or the regions in template order when too narrow, as a screen reader hears them. [GRID()](/reference/sharpmush-help/grid-function/#grid) with `"template"` does the same for a list.

Options (the first argument, which may be empty):
- `"gap":<n>` - spaces between the columns; two by default.
- `"joined":true` - the regions in one box with shared edges, each region's title in the line above it, in the portal and a telnet client alike; regions too narrow to sit side by side stack inside it.
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders). They set the border of every box and rule inside that names none.
- `"theme":"<theme>"` and `"width":<n>` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"class":"<names>"` and `"id":"<name>"` - see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

In the portal the region `side` is the grid area `side` with the class `ms-area-side`, so a stylesheet can rearrange regions by name (see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names)). A name of letters, digits, `-` and `_`, starting with a letter, is kept; any other is numbered.

A region that is not a rectangle, or rows of different lengths, are `#-1 INVALID AREA TEMPLATE`; a name the template lacks is `#-1 NO SUCH AREA`.

### Example
```sharp
> think areas({{"width":40}},head head|side main,head,Raya,side,Str 15,main,Fighter 3)
Raya
Str 15               Fighter 3
```
