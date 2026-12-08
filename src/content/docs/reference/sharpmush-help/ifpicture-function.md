---
title: "ifpicture()"
description: "SharpMUSH documentation for ifpicture()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "ifpicture-function",
  "lookup": "ifpicture()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "who-sees",
      "heading": "Who sees it",
      "lookup": "ifpicture() who sees it"
    },
    {
      "id": "in-a-box",
      "heading": "In a box",
      "lookup": "ifpicture() in a box"
    },
    {
      "id": "example",
      "heading": "Example",
      "lookup": "ifpicture() example"
    }
  ]
}
-->
## ifpicture()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`ifpicture(<content>[, <otherwise>])`

Shows *&lt;content&gt;* only to a reader whose client can draw its pictures where they are, such as inside a box. Everyone else sees *&lt;otherwise&gt;*, or nothing.

- [ifpicture() who sees it](/reference/sharpmush-help/ifpicture-function/#who-sees-it): which clients get the content
- [ifpicture() in a box](/reference/sharpmush-help/ifpicture-function/#in-a-box): a picture section of a box
- [ifpicture() example](/reference/sharpmush-help/ifpicture-function/#example): a card with a picture section

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FIGURE()](/reference/sharpmush-help/figure-function/#figure)
- [IMAGE()](/reference/sharpmush-help/image-function/#image)
- [BOX()](/reference/sharpmush-help/box-function/#box)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [DETAILS()](/reference/sharpmush-help/details-function/#details)
- [GRAPHICS](/reference/sharpmush-help/graphics/#graphics)

</nav>


### Who sees it

Each reader's client is checked when the text is sent to them:

- The web portal sees *&lt;content&gt;*.
- A terminal sent pictures (Kitty, iTerm2, Sixel or half blocks; see [GRAPHICS](/reference/sharpmush-help/graphics/#graphics) for how its method is chosen) and an MXP client that draws `IMAGE` see *&lt;content&gt;*, once the game has fetched each picture.
- A Pueblo client, a terminal with graphics off and an MXP client without `IMAGE` see *&lt;otherwise&gt;*.
- A screen reader hears *&lt;otherwise&gt;*.

Every [FIGURE()](/reference/sharpmush-help/figure-function/#figure) in *&lt;content&gt;* has to be drawn as its picture. If one cannot be (the caller may not show pictures, `image_hosts` refuses its host, or the picture cannot be fetched), the reader sees *&lt;otherwise&gt;*.

On its own line with nothing for the reader, ifpicture() leaves no empty line.

```sharp
> think ifpicture(figure(/assets/logo.png,The game's logo,=^.^=),The logo is on the portal.)
The logo is on the portal.
```

Output: what a telnet client without pictures sees. The portal shows the picture.

### In a box

On a line of its own in a [BOX()](/reference/sharpmush-help/box-function/#box) body, ifpicture() is a section of the box. A [RULE()](/reference/sharpmush-help/rule-function/#rule) at its start divides the box. A reader who does not see it gets the box without it, with no empty line and no broken sides.

Put a picture in a box this way, not as a bare figure() or image(). A Pueblo client puts a picture on a line of its own, which breaks the box around it.

### Example

```sharp
> think box(Name: Ada%r[ifpicture([rule(Picture)]%r[figure(/assets/logo.png,The game's logo,=^.^=)])]%rAge: 30,,20,{{"border":"ascii"}})
+------------------+
| Name: Ada        |
| Age: 30          |
+------------------+
```

Output: a client that draws pictures sees a `Picture` divider and the picture between the two lines. A client that does not sees the box above.
