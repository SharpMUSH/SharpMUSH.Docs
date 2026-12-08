---
title: "securex()"
description: "SharpMUSH documentation for securex()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "securex-function",
  "lookup": "securex()",
  "since": "0.9.0",
  "aliases": [
    "securex"
  ],
  "sections": []
}
-->
## securex()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`securex(<string>[, <keep>])`

Returns `<string>` with each of `% $ ^ \ [ ] ( ) { } , ;` turned into a space, like [secure()](/reference/sharpmush-help/secure-function/#secure), except for the characters listed in `<keep>`.

In RhostMUSH the letter `a` in `<keep>` also keeps its colour substitutions. SharpMUSH code has none, so `a` keeps nothing more. securex() comes from RhostMUSH.

```sharp
> think securex(\[a\]\,b)
 a  b
> think securex(\[a\]\,b,\[\])
[a] b
```

Output: the brackets go unless they are kept.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [secure()](/reference/sharpmush-help/secure-function/#secure)
- [escape()](/reference/sharpmush-help/escape-function/#escape)
- [escapex()](/reference/sharpmush-help/escapex-function/#escapex)

</nav>

