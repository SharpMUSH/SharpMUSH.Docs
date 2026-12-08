---
title: "colordepth()"
description: "SharpMUSH documentation for colordepth()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "colordepth-function",
  "lookup": "colordepth()",
  "since": "1.0.0",
  "aliases": [
    "colordepth"
  ],
  "sections": []
}
-->
## colordepth()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`colordepth(<player|descriptor>)`

Returns the colour depth a connection is sent:

| Depth | Colour |
| --- | --- |
| 0 | none, or highlight only |
| 4 | the sixteen ANSI colours |
| 8 | the 256 xterm colours |
| 24 | full colour |

It reads the same colour style as [terminfo()](/reference/sharpmush-help/terminfo-function/#terminfo), which takes the client and the player's ANSI, COLOR, XTERM256 and TRUECOLOR flags into account. A player with more than one connection answers for the least idle one. Only the player on the connection and objects with See_All may ask.

colordepth() comes from TinyMUX, where 24 means a player with the HTML flag; here it means 24-bit colour.

```sharp
> think colordepth(me)
8
```

Output: a client that draws 256 colours.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [terminfo()](/reference/sharpmush-help/terminfo-function/#terminfo)
- [width()](/reference/sharpmush-help/width-function/#width)
- [ansi()](/reference/sharpmush-help/ansi-function/#ansi)

</nav>

