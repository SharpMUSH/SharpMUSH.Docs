---
title: "lband()"
description: "SharpMUSH documentation for lband()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "lband-function",
  "lookup": "lband()",
  "since": "0.9.0",
  "aliases": [
    "LBOR()",
    "LBXOR()",
    "lband",
    "lbor",
    "lbxor"
  ],
  "sections": []
}
-->
## lband()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`lband([<list>[, <delimiter>]])`<br>
`lbor([<list>[, <delimiter>]])`<br>
`lbxor([<list>[, <delimiter>]])`

Return the bitwise AND, OR and exclusive OR of every integer in *&lt;list&gt;*. *&lt;delimiter&gt;* separates the integers, a space by default. Any item that is not an integer gives `#-1 ARGUMENTS MUST BE INTEGERS`. An empty list gives -1 from lband() (every bit set) and 0 from lbor() and lbxor().

These functions come from TinyMUX.

```sharp
> think [lband(7 14)] [lbor(1 2 4)] [lbxor(255 15)]
6 7 240
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [BAND()](/reference/sharpmush-help/band-function/#band)
- [BOR()](/reference/sharpmush-help/bor-function/#bor)
- [BXOR()](/reference/sharpmush-help/bxor-function/#bxor)
- [LAND()](/reference/sharpmush-help/land-function/#land)

</nav>

