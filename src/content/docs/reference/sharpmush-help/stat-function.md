---
title: "stat()"
description: "SharpMUSH documentation for stat()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "stat-function",
  "lookup": "stat()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "stat() examples"
    }
  ]
}
-->
## stat()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`stat(<value>, <label>[, <note>[, <tone>[, <options>]]])`

One figure worth showing on its own: *&lt;value&gt;* in bold, *&lt;label&gt;* under it saying what it counts, and *&lt;note&gt;* under that, such as a change since yesterday, in the colour *&lt;tone&gt;* names (any name [TONE()](/reference/sharpmush-help/tone-function/#tone) takes). The web portal draws a tile with the value large. A telnet client gets the lines centred, and a screen reader hears one line: `Players online: 42, up 3`. An unknown tone returns `#-1 UNKNOWN TONE`.

A row of figures is a [FLEX()](/reference/sharpmush-help/flex-function/#flex) of them. *&lt;options&gt;* takes `"width"`, `"theme"`, `"class"` and `"id"`, as the other layout functions do; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

- [stat() examples](/reference/sharpmush-help/stat-function/#examples): a figure with a note, a row of them, an unknown tone

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CARD()](/reference/sharpmush-help/card-function/#card)
- [GAUGE()](/reference/sharpmush-help/gauge-function/#gauge)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Examples

```sharp
> think stat(42,Players online,up 3,success)
                                      42
                                Players online
                                     up 3
> think flex({{"width":40}},stat(42,Online),stat(7,Scenes))
        42                    7
      Online               Scenes
> think stat(42,Players online,up 3,sparkly)
#-1 UNKNOWN TONE
```
