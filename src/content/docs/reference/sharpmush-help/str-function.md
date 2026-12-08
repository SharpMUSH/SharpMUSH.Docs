---
title: "str()"
description: "SharpMUSH documentation for str()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "str-function",
  "lookup": "str()",
  "since": "0.9.0",
  "aliases": [
    "str"
  ],
  "sections": []
}
-->
## str()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`str(<string>, <match>)`

Returns `<string>` from the first place `<match>` starts to the end, the match included. When `<match>` is not in `<string>`, it returns `#-1`. Case matters.

[after()](/reference/sharpmush-help/after-function/#after) is the same without the match itself. str() comes from RhostMUSH.

```sharp
> think str(The quick fox,qu)
quick fox
> think str(The quick fox,QU)
#-1
```

Output: the rest of the string from `qu`, and `#-1` when case does not match.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [after()](/reference/sharpmush-help/after-function/#after)
- [before()](/reference/sharpmush-help/before-function/#before)
- [pos()](/reference/sharpmush-help/pos-function/#pos)

</nav>

