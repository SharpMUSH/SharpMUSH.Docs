---
title: "delextract()"
description: "SharpMUSH documentation for delextract()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "delextract-function",
  "lookup": "delextract()",
  "since": "0.9.0",
  "aliases": [
    "delextract"
  ],
  "sections": []
}
-->
## delextract()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`delextract(<list>, <first>, <count>[, <delimiter>])`

Returns *&lt;list&gt;* without the *&lt;count&gt;* words that start at position *&lt;first&gt;*, counting from 1. A *&lt;first&gt;* below 1 counts as 1, and a *&lt;count&gt;* below 1 gives the list back unchanged. *&lt;delimiter&gt;* separates the words, a space by default, and joins the ones left.

This function comes from TinyMUX.

```sharp
> think delextract(a b c d e, 2, 2)
a d e
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [EXTRACT()](/reference/sharpmush-help/extract-function/#extract)
- [LDELETE()](/reference/sharpmush-help/ldelete-function/#ldelete)
- [REMOVE()](/reference/sharpmush-help/remove-function/#remove)

</nav>

