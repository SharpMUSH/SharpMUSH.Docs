---
title: "wordpos()"
description: "SharpMUSH documentation for wordpos()"
sidebar:
  hidden: true
---

## wordpos()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`wordpos(<list>, <number>[, <delimiter>])`

  Returns the number of the word within `<list>` where the `<number>`th character falls. Characters and words are numbered starting with 1, and `<delimiter>`s between words are treated as belonging to the word that follows them. If the list is less than `<number>` characters long, #-1 is returned. `<delimiter>` defaults to a space.

  Example:
```sharp
say wordpos(foo bar baz, 5)
You say, "2"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MEMBER()](/reference/sharpmush-help/member-function/#member)
- [POS()](/reference/sharpmush-help/pos-function/#pos)
- [LPOS()](/reference/sharpmush-help/lpos-function/#lpos)

</nav>

