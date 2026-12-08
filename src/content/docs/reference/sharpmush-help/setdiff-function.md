---
title: "setdiff()"
description: "SharpMUSH documentation for setdiff()"
sidebar:
  hidden: true
---

## setdiff()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`setdiff(<list1>, <list2>[, <delimiter>[, <sort type>[, <osep>]]])`

  This function returns the difference of two sets -- i.e., the elements in `<list1>` that aren't in `<list2>`. The list that is returned is sorted. Natural sorting is the default. You can change this with the fourth argument, which is a sort type as defined in [SORTING](/reference/sharpmush-help/sorting/#sorting). With four arguments, an empty fourth joins without separators. Otherwise it is a sort type; unknown types keep the default sort. Output uses the input delimiter unless you supply `<osep>` as argument five.

  Example:
```sharp
say setdiff(foo baz gleep bar, bar moof gleep)
You say, "baz foo"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SETINTER()](/reference/sharpmush-help/setinter-function/#setinter)
- [SETSYMDIFF()](/reference/sharpmush-help/setsymdiff-function/#setsymdiff)
- [SETUNION()](/reference/sharpmush-help/setunion-function/#setunion)

</nav>

