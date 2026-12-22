---
title: "figure()"
description: "SharpMUSH documentation for figure()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "figure-function",
  "lookup": "figure()",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {
      "id": "arguments",
      "heading": "Arguments",
      "lookup": "figure() arguments"
    },
    {
      "id": "who-sees",
      "heading": "Who sees the picture",
      "lookup": "figure() who sees the picture"
    },
    {
      "id": "example",
      "heading": "Example",
      "lookup": "figure() example"
    }
  ]
}
-->
## figure()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`figure(<address>[, <description>[, <art>[, <float>[, <beside>[, <width>[, <options>]]]]]])`

A picture, the text art a terminal shows instead of it, and the text that goes beside it.

- [figure() arguments](/reference/sharpmush-help/figure-function/#arguments): the address, description, art, float and text beside
- [figure() who sees the picture](/reference/sharpmush-help/figure-function/#who-sees-the-picture): who is shown the picture, and who the art
- [figure() example](/reference/sharpmush-help/figure-function/#example): a cat with text beside it

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [IMAGE()](/reference/sharpmush-help/image-function/#image)
- [IFPICTURE()](/reference/sharpmush-help/ifpicture-function/#ifpicture)
- [MEDIA FUNCTIONS](/reference/sharpmush-help/media-functions/#media-functions)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [GRAPHICS](/reference/sharpmush-help/graphics/#graphics)
- [Screen Reader Support](/reference/sharpmush-help/screenreader-support/#screen-reader-support)

</nav>


### Arguments

- *&lt;address&gt;* - the picture, as for [IMAGE()](/reference/sharpmush-help/image-function/#image).
- *&lt;description&gt;* - what it shows, for a reader who cannot see it.
- *&lt;art&gt;* - the text art a telnet client sees; its lines keep their own spacing.
- *&lt;float&gt;* - `none` (the default: the picture on its own lines, *&lt;beside&gt;* under it), `left` or `right`, the same words [IMAGE()](/reference/sharpmush-help/image-function/#image) floats by.
- *&lt;beside&gt;* - the text beside the picture. It can be a layout, such as [FIELDS()](/reference/sharpmush-help/fields-function/#fields).
- *&lt;width&gt;* - the width of the whole figure; see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions) for leaving it out.
- *&lt;options&gt;* - `"width"`, `"theme"`, `"class"` and `"id"`; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names). A `"width"` here wins over *&lt;width&gt;*.

Floated, *&lt;beside&gt;* flows down the other side of the art in a telnet client and wraps back to the full width once past it; in the web portal, it flows round the picture.

### Who sees the picture

The picture is shown only when the caller may use image() (a Wizard, or the Send_Image or Send_OOB @power; the approved role holds Send_Image) and the `image_hosts` option allows its host. Otherwise the portal shows the art too, or the description when there is none.

### Example

```sharp
> think figure(https://example.com/cat.png,A cat,/|_/|%r=^.^=%r%b> <,left,The cat sits by the fire and watches the door all night long.,24)
/|_/|  The cat sits by
=^.^=  the fire and
 > <   watches the door
all night long.
```
