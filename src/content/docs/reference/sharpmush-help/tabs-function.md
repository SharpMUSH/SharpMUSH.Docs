---
title: "tabs()"
description: "SharpMUSH documentation for tabs()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "tabs-function",
  "lookup": "tabs()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "tabs() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "tabs() examples"
    }
  ]
}
-->
## tabs()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`tabs(<options>, <label1>, <content1>[, ... <labelN>, <contentN>][, <otherwise>])`

Panes the web portal shows one at a time under a strip of their labels, such as a sheet's Stats, Skills and Gear. Each *&lt;content&gt;* may hold line breaks and other layouts.

Only the portal switches panes in place. A last argument with no pair, *&lt;otherwise&gt;*, is what every other reader is sent, the way [SWITCH()](/reference/sharpmush-help/switch-function/#switch) takes a default: a short version, or the commands that show each pane. Without it they get every pane, one after another, under a rule bearing its label, and a screen reader hears each label before its pane. [LTABS()](/reference/sharpmush-help/ltabs-function/#ltabs) takes the labels and contents as lists.

Every pane is sent with the layout, so keep out of it what the reader may not see.

- [tabs() options](/reference/sharpmush-help/tabs-function/#options): the pane that opens first, borders, width and theme
- [tabs() examples](/reference/sharpmush-help/tabs-function/#examples): every pane stacked, and a line for telnet

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LTABS()](/reference/sharpmush-help/ltabs-function/#ltabs)
- [DETAILS()](/reference/sharpmush-help/details-function/#details)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Options

Options (the first argument, which may be empty):
- `"selected":<n>` - the pane the portal opens first; 1 by default. Out of range returns `#-1 LAYOUT OPTION SELECTED: ARGUMENT OUT OF RANGE`.
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders). They set the rules and boxes inside.
- `"width":<n>` and `"theme":"<theme>"` - as [BOX()](/reference/sharpmush-help/box-function/#box) takes them.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Example
```sharp
> think tabs({{"selected":3}},Stats,Str 3,Gear,Sword)
#-1 LAYOUT OPTION SELECTED: ARGUMENT OUT OF RANGE
```

### Examples

```sharp
> think tabs({{"width":30}},Stats,Str 3%rDex 2,Gear,Sword)
===========< Stats >==========
Str 3
Dex 2
===========< Gear >===========
Sword
> think tabs({{"selected":2}},Stats,Str 3,Gear,Sword,Type +sheet/stats or +sheet/gear.)
Type +sheet/stats or +sheet/gear.
```
