---
title: "merge()"
description: "SharpMUSH documentation for merge()"
sidebar:
  hidden: true
---

## merge()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`merge(<string1>, <string2>, <characters>)`

  This function merges `<string1>` and `<string2>`, depending on `<characters>`. If a character in `<string1>` is the same as one in `<characters>`, it is replaced by the character in the corresponding position in `<string2>`. The two strings must be of the same length.

  Example:
```sharp
say merge(AB--EF,abcdef,-)
You say, "ABcdEF"
```

  Spaces need to be treated specially. An empty argument is considered to equal a space, for `<characters>`.

  Example:
```sharp
say merge(AB[space(2)]EF,abcdef,)
You say, "ABcdEF"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SPLICE()](/reference/sharpmush-help/splice-function/#splice)
- [TR()](/reference/sharpmush-help/tr-function/#tr)

</nav>

