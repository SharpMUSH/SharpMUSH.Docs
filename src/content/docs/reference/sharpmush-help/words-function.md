---
title: "words()"
description: "SharpMUSH documentation for words()"
sidebar:
  hidden: true
---

## words()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`words(<list>[, <delimiter>])`

  words() returns the number of elements in `<list>`. Elements of `<list>` are separated by `<delimiter>`, which defaults to a space.

  When the `<delimiter>` is a space, empty elements are not counted.

  Examples:
```sharp
think words(1 2%b%b3, %b)
3
```

    > think words(1|2||3, |)<br>
    4


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRLEN()](/reference/sharpmush-help/strlen-function/#strlen)
- [ITEMS()](/reference/sharpmush-help/items-function/#items)

</nav>

