---
title: "setsymdiff()"
description: "SharpMUSH documentation for setsymdiff()"
sidebar:
  hidden: true
---

## setsymdiff()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`setsymdiff(<list1>, <list2>[, <delimiter>[, <sort type>[, <osep>]]])`

  This function returns the symmetric difference of two sets -- i.e., the elements that only appear in one or the other of the lists, but not in both. The list that is returned is sorted. Natural sorting is the default. You can change this with the fourth argument, which is a sort type as defined in [SORTING](/reference/sharpmush-help/sorting/#sorting). With four arguments, an empty fourth joins without separators. Otherwise it is a sort type; unknown types keep the default sort. Output uses the input delimiter unless you supply `<osep>` as argument five.

  Example:
```sharp
say setsymdiff(foo baz gleep bar, bar moof gleep)
You say, "baz foo moof"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SETDIFF()](/reference/sharpmush-help/setdiff-function/#setdiff)
- [SETINTER()](/reference/sharpmush-help/setinter-function/#setinter)
- [SETUNION()](/reference/sharpmush-help/setunion-function/#setunion)

</nav>

