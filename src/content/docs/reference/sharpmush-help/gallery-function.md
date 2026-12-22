---
title: "gallery()"
description: "SharpMUSH documentation for gallery()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "gallery-function",
  "lookup": "gallery()",
  "since": "unreleased",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "gallery() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "gallery() examples"
    }
  ]
}
-->
## gallery()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`gallery(<options>, <item1>[, ... <itemN>])`

Pictures side by side, each with a caption under it: the cast of a scene, the rooms of a house, a character's portraits. Each item is an [IMAGE()](/reference/sharpmush-help/image-function/#image), with any text beside it as its caption.

- The web portal draws a grid of equal tiles. A tile opens its picture full size in a new tab.
- A terminal that draws pictures puts as many tiles across as fit.
- MXP and Pueblo clients get each picture with its caption under it, one after another.
- A telnet client that draws no pictures gets each address and caption, or each description and caption when set to show descriptions. A screen reader hears each caption, then the description.

An item with no picture in it returns `#-1 GALLERY ITEMS MUST HOLD A PICTURE`. Since [IMAGE()](/reference/sharpmush-help/image-function/#image) returns words for a host `image_hosts` refuses, such an item returns it too.

- [gallery() options](/reference/sharpmush-help/gallery-function/#options): width, tile size and theme
- [gallery() examples](/reference/sharpmush-help/gallery-function/#examples): two portraits, an item with no picture, one list

[LGALLERY()](/reference/sharpmush-help/lgallery-function/#lgallery) takes the items in one list instead.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LGALLERY()](/reference/sharpmush-help/lgallery-function/#lgallery)
- [IMAGE()](/reference/sharpmush-help/image-function/#image)
- [FIGURE()](/reference/sharpmush-help/figure-function/#figure)
- [CARD()](/reference/sharpmush-help/card-function/#card)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Options

Options (the first argument, which may be empty):
- `"width":<n>` - the width to draw it at; the reader's by default.
- `"tile":<n>` - how many cells wide a tile is, 4 to 200. 20 by default.
- `"theme":"<theme>"` - colours for the layout; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples

```sharp
> think gallery(,image(https://example.com/wren.png,Wren at the lamp)Wren,image(https://example.com/tam.png,Tam on the pier)Tam)
[Wren at the lamp]
Wren
[Tam on the pier]
Tam
> think gallery(,Just words)
#-1 GALLERY ITEMS MUST HOLD A PICTURE
```

Output: what a client set to show descriptions sees. A telnet client that draws no pictures sees each address instead, `https://example.com/wren.png` and `https://example.com/tam.png`.
