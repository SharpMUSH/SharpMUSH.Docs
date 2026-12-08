---
title: "playmem()"
description: "SharpMUSH documentation for playmem()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "playmem-function",
  "lookup": "playmem()",
  "since": "0.9.0",
  "aliases": [
    "playmem"
  ],
  "sections": []
}
-->
## playmem()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`playmem([<player>])`

The TinyMUX form of [playermem()](/reference/sharpmush-help/playermem-function/#playermem): *&lt;player&gt;* is optional and defaults to you. It returns how many bytes everything *&lt;player&gt;* owns holds, counted as [objmem()](/reference/sharpmush-help/objmem-function/#objmem) counts. A player you cannot examine gives `#-1 PERMISSION DENIED`.

This function comes from TinyMUX.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [PLAYERMEM()](/reference/sharpmush-help/playermem-function/#playermem)
- [OBJMEM()](/reference/sharpmush-help/objmem-function/#objmem)

</nav>

