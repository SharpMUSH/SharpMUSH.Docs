---
title: "remove()"
description: "SharpMUSH documentation for remove()"
sidebar:
  hidden: true
---

## remove()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`remove(<list>, <words>[, <delimiter>[, <osep>]])`

  This function removes the first occurrence of every word in the list `<words>` from `<list>`, and returns the resulting `<list>`. It is case sensitive.

  Elements of `<list>` and `<words>` are both separated by `<delimiter>`, which defaults to a space. `<osep>`, as in TinyMUX, separates the elements of the result; it defaults to `<delimiter>`.

  Examples:
```sharp
think remove(this is a test, is)
this a test
think remove(a|b|c, b, |, -)
a-c
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [INSERT()](/reference/sharpmush-help/insert-function/#insert)
- [LDELETE()](/reference/sharpmush-help/ldelete-function/#ldelete)
- [SETDIFF()](/reference/sharpmush-help/setdiff-function/#setdiff)
- [DELEXTRACT()](/reference/sharpmush-help/delextract-function/#delextract)

</nav>

