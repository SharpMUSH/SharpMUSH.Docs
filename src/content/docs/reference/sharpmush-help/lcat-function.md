---
title: "lcat()"
description: "SharpMUSH documentation for lcat()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "lcat-function",
  "lookup": "lcat()",
  "since": "0.9.0",
  "aliases": [
    "lcat"
  ],
  "sections": []
}
-->
## lcat()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`lcat(<list>[, <delimiter>[, <osep>]])`

Joins the words of *&lt;list&gt;* into one string. *&lt;delimiter&gt;* separates the words, a space by default. *&lt;osep&gt;* goes between them, and is nothing unless you give one. An *&lt;osep&gt;* of `@@` is nothing too.

This function comes from TinyMUX.

```sharp
> think lcat(a b c)
abc
> think lcat(a|b|c, |, +)
a+b+c
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CAT()](/reference/sharpmush-help/cat-function/#cat)
- [STRCAT()](/reference/sharpmush-help/cat-function/#cat)
- [GRAPHEMES()](/reference/sharpmush-help/graphemes-function/#graphemes)

</nav>

