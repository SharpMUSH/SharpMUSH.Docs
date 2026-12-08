---
title: "mid()"
description: "SharpMUSH documentation for mid()"
sidebar:
  hidden: true
---

## mid()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`mid(<string>, <first>, <length>)`

  mid() returns `<length>` characters from `<string>`, starting from the `<first>` character. If `<length>` is positive, it counts forwards from the `<first>` character; for negative `<length>`s, it counts backwards. Note that the first character in `<string>` is numbered 0, not 1.

  Examples:
```sharp
say mid(testing, 2, 2)
You say, "st"
say mid(testing, 2, -2)
You say, "es"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LEFT()](/reference/sharpmush-help/left-function/#left)
- [RIGHT()](/reference/sharpmush-help/right-function/#right)
- [STRDELETE()](/reference/sharpmush-help/strdelete-function/#strdelete)
- [creplace()](/reference/sharpmush-help/creplace-function/#creplace)
- [DELETE()](/reference/sharpmush-help/strdelete-function/#strdelete)
- [ELEMENTPOS()](/reference/sharpmush-help/elementpos-function/#elementpos)

</nav>

