---
title: "lreplace()"
description: "SharpMUSH documentation for lreplace()"
sidebar:
  hidden: true
---

## lreplace()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lreplace(<list>, <position(s)>, <new item>[, <delimiter>[, <osep>]])`

  This replaces the item(s) at the given `<position(s)>` in `<list>` with `<new item>`. `<delimiter>` defaults to a space, and `<osep>` defaults to `<delimiter>`. Null items are counted when determining position.

  If `<position>` is negative, it counts backwards from the end of the list. A `<position>` of -1 will replace the last element, -2 the element before last, and so on.

  Examples:
```sharp
say lreplace(Turn north at the junction,2,south)
You say, "Turn south at the junction"
```

    > say lreplace(Turn north at the junction,-1,crossroads)<br>
    You say, "Turn north at the crossroads"

    > say lreplace(blue|red|green|yellow,3,white,|)<br>
    You say, "blue|red|white|yellow"

    > say lreplace(this starts and ends the same, 1 -1, foo)<br>
    You say, "foo starts and ends the foo"

  replace() is an alias for lreplace(), for backwards compatability.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LDELETE()](/reference/sharpmush-help/ldelete-function/#ldelete)
- [INSERT()](/reference/sharpmush-help/insert-function/#insert)
- [SETDIFF()](/reference/sharpmush-help/setdiff-function/#setdiff)
- [SPLICE()](/reference/sharpmush-help/splice-function/#splice)
- [STRREPLACE()](/reference/sharpmush-help/strreplace-function/#strreplace)
- [AINDEX()](/reference/sharpmush-help/aindex-function/#aindex)
- [creplace()](/reference/sharpmush-help/creplace-function/#creplace)

</nav>

