---
title: "setunion()"
description: "SharpMUSH documentation for setunion()"
sidebar:
  hidden: true
---

## setunion()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`setunion(<list1>, <list2>[, <delimiter>[, <sort type>[, <osep>]]])`

  This function returns the union of two sets -- i.e., all the elements of both `<list1>` and `<list2>`, minus any duplicate elements. The list returned is sorted. Natural sorting is the default. You can change this with the fourth argument, which is a sort type as defined in [SORTING](/reference/sharpmush-help/sorting/#sorting). With four arguments, an empty fourth joins without separators. Otherwise it is a sort type; unknown types keep the default sort. Output uses the input delimiter unless you supply `<osep>` as argument five.

  TinyMUX writes `<osep>` before `<sort type>`. A fourth argument that names no sort type, before a fifth that does, is read that way; under the `mux_arguments` @config option the fourth is always `<osep>` (`@@` for none). The same goes for setdiff(), setinter() and setsymdiff().

    > say setunion(B a c, b, %b, |, a)<br>
    You say, "B|a|b|c"

  Examples:
```sharp
say setunion(foo baz gleep bar, bar moof gleep)
You say, "bar baz foo gleep moof"
```

    > say setunion(1.1 1.0, 1.000)<br>
    You say, "1.0 1.000 1.1"

    > say setunion(1.1 1.0, 1.000, %b, f)<br>
    You say, "1.0 1.1"

  The sort type `keep` does not sort: each element stays where it first appears.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SETDIFF()](/reference/sharpmush-help/setdiff-function/#setdiff)
- [SETINTER()](/reference/sharpmush-help/setinter-function/#setinter)
- [SETSYMDIFF()](/reference/sharpmush-help/setsymdiff-function/#setsymdiff)
- [LISTDIFF()](/reference/sharpmush-help/listdiff-function/#listdiff)
- [SORTING](/reference/sharpmush-help/sorting/#sorting)
- [UNIQUE()](/reference/sharpmush-help/unique-function/#unique)

</nav>

