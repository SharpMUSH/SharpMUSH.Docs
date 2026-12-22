---
title: "flex()"
description: "SharpMUSH documentation for flex()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "flex-function",
  "lookup": "flex()",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "flex() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "flex() examples"
    },
    {
      "id": "panes",
      "heading": "Panes",
      "lookup": "flex() panes"
    },
    {
      "id": "pane-rules",
      "heading": "How panes are drawn",
      "lookup": "flex() pane rules"
    }
  ]
}
-->
## flex()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`flex(<options>, <item1>[, ... , <itemN>])`

Puts the items side by side, sharing the width. When they do not fit, because an item would fall under its least width, they stack one under the other instead; in the web portal they wrap onto rows of their own. An item is any text or layout, or an [ITEM()](/reference/sharpmush-help/item-function/#item) that says how wide it wants to be. Items that do not say share what the others leave.

- [flex() options](/reference/sharpmush-help/flex-function/#options): borders, theme, width, gap, separator and alignment
- [flex() examples](/reference/sharpmush-help/flex-function/#examples): separated columns, spread items and centred items
- [flex() panes](/reference/sharpmush-help/flex-function/#panes): a row that splits a box into panes sharing its edges
- [flex() pane rules](/reference/sharpmush-help/flex-function/#how-panes-are-drawn): widths, titles, pictures, and when panes are an ordinary row

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ITEM()](/reference/sharpmush-help/item-function/#item)
- [LFLEX()](/reference/sharpmush-help/lflex-function/#lflex)
- [BOX()](/reference/sharpmush-help/box-function/#box)
- [ALIGN()](/reference/sharpmush-help/align/#align)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [FIELDS()](/reference/sharpmush-help/fields-function/#fields)

</nav>


### Options

Options (the first argument, which may be empty):
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders). They set the border of every box and rule inside that names none.
- `"theme":"<theme>"` - colours for the layout and everything inside it; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"width":<n>` - the width of the whole row; see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions) for leaving it out.
- `"gap":<n>` - spaces between items, 0 to 20. Two by default.
- `"sep":"<text>"` - drawn between items on every line instead of the gap, for example `"sep":" | "`.
- `"justify":"<where>"` - `start`, `end`, `center` or `between`: where spare width goes when no item takes it.
- `"align":"<where>"` - `top`, `center` or `bottom`: where a shorter item sits against the tallest.
- `"vertical":true` - always one under the other.
- `"join":true` - inside a [BOX()](/reference/sharpmush-help/box-function/#box), the items are panes that share the box's edges; see [flex() panes](/reference/sharpmush-help/flex-function/#panes).
- `"wrap":true` - items that do not fit move to the next row, each row as full as it can be and the rows even, instead of every item stacking. An item's `min` says how narrow it may get.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples

```sharp
> think flex({{"sep":" | ","width":40}},item(Strength%rAgility,18),item(High%rLow,19))
Strength           | High
Agility            | Low
```

```sharp
> think flex({{"width":40,"justify":"between"}},item(Left,8),item(Right,8))
Left                            Right
```

```sharp
> think flex({{"width":30,"sep":" | ","align":"center"}},item(One%rTwo%rThree,10),item(Mid,10))
One        |
Two        | Mid
Three      |
```

### Panes

With `"join":true`, a flex() that is a part of a [BOX()](/reference/sharpmush-help/box-function/#box) body splits the box into panes. A line of the box's side runs between each two panes, and a [RULE()](/reference/sharpmush-help/rule-function/#rule) on a line of its own in a pane divides that pane from side to side. Where lines meet, the box uses its own tees and crosses (the `teet`, `teeb` and `cross` pieces in [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders)). A rule() in the box outside the flex() is a divider across the whole box, as in any box.

```sharp
> think box(flex({{"join":true}},item(Stats%r[rule()]%rSkills,12),Bio%r[rule()]%rNotes,Portrait)%r[rule(Footer)]%rThe end.,Sheet,40)
+============+==< Sheet >=+============+
| Stats      | Bio        | Portrait   |
+============+============+            |
| Skills     | Notes      |            |
+============+=< Footer >=+============+
| The end.                             |
+======================================+
```

See [flex() pane rules](/reference/sharpmush-help/flex-function/#how-panes-are-drawn) for widths, titles, pictures and when panes are an ordinary row.

### How panes are drawn

How [flex() panes](/reference/sharpmush-help/flex-function/#panes) are drawn:
- An [ITEM()](/reference/sharpmush-help/item-function/#item) keeps its width. The last pane takes the width left over, so the row always reaches the right side. `"justify"` has no effect on panes.
- `"align"` places a shorter pane at the top, middle or bottom.
- A title in an edge is never cut by a line; the line meets the edge without a junction there.
- A rule() first in the box draws a divider right under the top edge, and last, right over the bottom edge.
- A picture in a pane shows as it does anywhere in a box: as its text in a terminal, and as an image no wider than the pane in the web portal.
- A screen reader hears the panes one after another, without lines.

The items are an ordinary row, and stack when they do not fit, when the flex() is not directly in a box, when the box has no border, when the flex() is `"vertical"`, or when the box's sides are wider than one character.

