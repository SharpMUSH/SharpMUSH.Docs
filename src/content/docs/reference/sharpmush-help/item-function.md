---
title: "item()"
description: "SharpMUSH documentation for item()"
sidebar:
  hidden: true
---

## item()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`item(<content>[, <width>[, <min>[, <grow>]]])`

One item of a [FLEX()](/reference/sharpmush-help/flex-function/#flex). *&lt;width&gt;* is `auto`, a number of cells (`35`) or a percentage (`40%`), optionally after [ALIGN()](/reference/sharpmush-help/align/#align)'s `<`, `-` or `>` to place the text left, centred or right. *&lt;min&gt;* is the fewest cells the item can be drawn in before the items stack. *&lt;grow&gt;* is its share of any spare width, against the other items'; an item with a fixed width takes none unless it is given one.

Used on its own, item() draws its content as a single column.

### Example
```sharp
> think item(Right,>20)
               Right
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FLEX()](/reference/sharpmush-help/flex-function/#flex)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [LFLEX()](/reference/sharpmush-help/lflex-function/#lflex)

</nav>

