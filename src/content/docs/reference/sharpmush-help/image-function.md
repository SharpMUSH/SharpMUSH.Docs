---
title: "image()"
description: "SharpMUSH documentation for image()"
sidebar:
  hidden: true
---

## image()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`image(<address>[, <description>[, <width>[, <height>[, <align>[, <options>]]]]])`

A picture. *&lt;width&gt;* and *&lt;height&gt;* are in pixels.

*&lt;align&gt;* is `left` or `right` to float the picture to that side with the text after it flowing beside it, or `top`, `middle` or `bottom` to set it in its line at that height. The portal, MXP and Pueblo follow it; a terminal shows the words wherever they are. Any other word returns `#-1 INVALID ALIGNMENT`. For a picture with text art for terminals, use [FIGURE()](/reference/sharpmush-help/figure-function/#figure) instead.

*&lt;description&gt;* is what a client with no pictures shows instead (the address itself when none is given), so it is worth writing. MXP gets `<IMAGE>`, Pueblo and the portal `<img>`, and a terminal the words.

*&lt;options&gt;* takes `"class"` and `"id"`, names the portal's stylesheet finds the picture by (`ms-c-<name>`, `ms-id-<name>`); see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names). Anything else returns `#-1 INVALID ARGUMENT`.

Put it inside [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink) for a picture that runs a command when clicked.

It needs a Wizard, the Send_OOB @power or the Send_Image @power (which the approved role holds); anyone else gets `#-1 PERMISSION DENIED`. A host the `image_hosts` option refuses is shown as the words.

### Example
```sharp
> @pemit %#=image(map.png,A map of the city,200)
> @pemit %#=cmdlink(image(map.png,A map),look map)
> @pemit %#=image(lamp.png,The lamp room,96,,left)The keeper's log lies open.
> @pemit %#=image(grass.png,~,16,16,,{{"class":"tile"}})
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FIGURE()](/reference/sharpmush-help/figure-function/#figure)
- [GALLERY()](/reference/sharpmush-help/gallery-function/#gallery)
- [IFPICTURE()](/reference/sharpmush-help/ifpicture-function/#ifpicture)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [IMAGE ATTRIBUTES](/reference/sharpmush-help/image-attributes/#image)

</nav>

