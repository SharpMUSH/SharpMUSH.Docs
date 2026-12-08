---
title: "butlast()"
description: "SharpMUSH documentation for butlast()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "butlast-function",
  "lookup": "butlast()",
  "since": "0.9.0",
  "aliases": [
    "LREST()",
    "butlast",
    "lrest"
  ],
  "sections": []
}
-->
## butlast()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`butlast([<list>[, <delimiter>]])`<br>
`lrest([<list>[, <delimiter>]])`

Returns every word of *&lt;list&gt;* but the last, joined by *&lt;delimiter&gt;* (a space by default). A list of one word or none gives an empty string. butlast() is the other half of [rest()](/reference/sharpmush-help/rest-function/#rest), which leaves out the first word. lrest() is the same function under its other TinyMUX name.

These functions come from TinyMUX.

```sharp
> think butlast(one|two|three, |)
one|two
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [REST()](/reference/sharpmush-help/rest-function/#rest)
- [FIRST()](/reference/sharpmush-help/first-function/#first)
- [LAST()](/reference/sharpmush-help/last-function/#last)
- [EXTRACT()](/reference/sharpmush-help/extract-function/#extract)

</nav>

