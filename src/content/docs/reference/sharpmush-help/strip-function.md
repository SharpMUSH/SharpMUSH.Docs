---
title: "strip()"
description: "SharpMUSH documentation for strip()"
sidebar:
  hidden: true
---

## strip()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strip(<string>[, <characters>[, <keep>]])`

  Removes every one of `<characters>` from `<string>`, wherever it appears. Case matters. When `<keep>` is 1, it keeps only those characters instead. Without `<characters>`, it returns `<string>` without its markup, as stripansi() does. Either way the result has no markup.

  Examples:
```sharp
think strip(This is a test, is)
Th  a tet
think strip(abcdefgABCDEFG, azGy!7$B)
bcdefgACDEF
think strip(This is a test,is,1)
isiss
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRIPANSI()](/reference/sharpmush-help/stripansi-function/#stripansi)
- [EDIT()](/reference/sharpmush-help/edit-function/#edit)
- [TR()](/reference/sharpmush-help/tr-function/#tr)

</nav>

