---
title: "strfunc()"
description: "SharpMUSH documentation for strfunc()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "strfunc-function",
  "lookup": "strfunc()",
  "since": "0.9.0",
  "aliases": [
    "strfunc"
  ],
  "sections": []
}
-->
## strfunc()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`strfunc(<function>, <list>[, <delimiter>])`

strfunc() calls the function `<function>` with the elements of `<list>` as its arguments. The elements are separated by `<delimiter>`, a space by default. Each element is passed as it stands, so brackets and commas in it are not evaluated again.

strfunc() comes from RhostMUSH.

```sharp
> think strfunc(add, 1 2 3 4)
10
> think strfunc(cat, a\[b\]|c, |)
a[b] c
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [fn()](/reference/sharpmush-help/fn-function/#fn)
- [ladd()](/reference/sharpmush-help/ladd-function/#ladd)

</nav>

