---
title: "lpos()"
description: "SharpMUSH documentation for lpos()"
sidebar:
  hidden: true
---

## lpos()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lpos(<string>, <character>)`

  This function returns a list of the positions where `<character>` appears in `<string>`, with the first character of the string being 0. Note that this differs from the pos() function, but is consistent with other string functions like mid() and strdelete().

  If `<character>` is a null argument, space is used. If `<character>` is not found anywhere in `<string>`, an empty list is returned.

  Example:
```sharp
say lpos(a-bc-def-g, -)
You say, "1 4 8"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [POS()](/reference/sharpmush-help/pos-function/#pos)
- [MEMBER()](/reference/sharpmush-help/member-function/#member)
- [element()](/reference/sharpmush-help/element-function/#element)
- [WORDPOS()](/reference/sharpmush-help/wordpos-function/#wordpos)

</nav>

