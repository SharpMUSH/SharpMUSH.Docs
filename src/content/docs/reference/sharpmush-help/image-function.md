---
title: "image()"
description: "SharpMUSH documentation for image()"
sidebar:
  hidden: true
---

## image()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`image(<address>[, <description>[, <width>[, <height>]]])`

A picture. *&lt;width&gt;* and *&lt;height&gt;* are in pixels.

*&lt;description&gt;* is what a client with no pictures shows instead (the address itself when none is given), so it is worth writing. MXP gets `<IMAGE>`, Pueblo and the portal `<img>`, and a terminal the words.

Put it inside [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink) for a picture that runs a command when clicked.

It needs a Wizard, the Send_OOB @power or the Send_Image @power (which the approved role holds); anyone else gets `#-1 PERMISSION DENIED`. A host the `image_hosts` option refuses is shown as the words.

### Example
```sharp
> @pemit %#=image(map.png,A map of the city,200)
> @pemit %#=cmdlink(image(map.png,A map),look map)
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FIGURE()](/reference/sharpmush-help/figure-function/#figure)
- [IFPICTURE()](/reference/sharpmush-help/ifpicture-function/#ifpicture)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [IMAGE ATTRIBUTES](/reference/sharpmush-help/image-attributes/#image)

</nav>

