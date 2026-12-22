---
title: "card()"
description: "SharpMUSH documentation for card()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "card-function",
  "lookup": "card()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "card() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "card() examples"
    }
  ]
}
-->
## card()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`card(<body>[, <title>[, <footer>[, <options>]]])`

*&lt;body&gt;* in a panel, with *&lt;title&gt;* in its top edge and *&lt;footer&gt;* under a divider: a character, a scene, a shop item or a board post. The web portal draws a rounded panel, and a picture that starts the body (a [FIGURE()](/reference/sharpmush-help/figure-function/#figure)) across its full width. A telnet client gets a box, and a screen reader hears the title, the body and the footer, one after another.

*&lt;body&gt;* and *&lt;footer&gt;* may hold line breaks and other layouts. A row of cards is a [FLEX()](/reference/sharpmush-help/flex-function/#flex) of them.

Keep commands and code a reader should copy outside a card: its sides are part of each line a terminal is sent.

- [card() options](/reference/sharpmush-help/card-function/#options): width, border, theme, background and picture
- [card() examples](/reference/sharpmush-help/card-function/#examples): a card with a footer, two cards side by side

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [BOX()](/reference/sharpmush-help/box-function/#box)
- [GALLERY()](/reference/sharpmush-help/gallery-function/#gallery)
- [STAT()](/reference/sharpmush-help/stat-function/#stat)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Options

Options (the last argument, which may be empty):
- `"width":<n>` - the width to draw it at; the reader's by default.
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders).
- `"theme":"<theme>"` - colours for its border and title; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"background":"<tone>"` - any name [TONE()](/reference/sharpmush-help/tone-function/#tone) takes, such as `success` or `purple`, as a soft tint behind the whole card in each reader's own theme. The portal tints the panel; a telnet client with 256 colours or more gets the tint behind every line of the card; a client with only 16 colours or none, and a screen reader, get no tint, since the nearest of 16 colours is too strong to read text over. An unknown name returns `#-1 UNKNOWN TONE`.
- `"picture":"<address>"` - a picture the portal lays behind the whole card, under a veil that keeps the text readable. It is decoration: every other client, and a screen reader, gets the card without it. It is kept only when the caller may show pictures, as for [IMAGE()](/reference/sharpmush-help/image-function/#image), and `image_hosts` allows its host; otherwise it is left out.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Example
```sharp
> think card(Hi,,,{{"background":"sparkly"}})
#-1 UNKNOWN TONE
```

### Examples

```sharp
> think card(A blade of House Venn.,Raya,Seen today,{{"width":40}})
+===============< Raya >===============+
| A blade of House Venn.               |
+======================================+
| Seen today                           |
+======================================+
> think flex({{"width":40}},card(12 online,Players),card(3 running,Scenes))
+===< Players >===+  +====< Scenes >===+
| 12 online       |  | 3 running       |
+=================+  +=================+
```
