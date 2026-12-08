---
title: "strdelete()"
description: "SharpMUSH documentation for strdelete()"
sidebar:
  hidden: true
---

## strdelete()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strdelete(<string>, <first>, <len>)`

  Return a modified `<string>`, with `<len>` characters starting after the character at position `<first>` deleted. In other words, it copies `<first>` characters, skips `<len>` characters, and then copies the remainder of the string. If `<len>` is negative, deletes characters leftwards from `<first>`. Characters are numbered starting at 0.

  Examples:
```sharp
say strdelete(abcdefgh, 3, 2)
You say, "abcfgh"
```
```sharp
    > say strdelete(abcdefgh, 3, -2)
    You say, "abcdefgh"
```
  A negative `<len>` deletes nothing. PennMUSH's own help claims it deletes backwards from
  `<first>`, but fun_delete leaves the count negative and ansi_string_delete returns early on it,
  so 1.8.8 answers the string untouched; SharpMUSH follows the code.

  A `<first>` past the end of the string, and a `<len>` of zero, likewise answer the string
  untouched. A negative `<first>` is `#-1 OUT OF RANGE`.

  delete() is an alias for strdelete(), for backwards compatability.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRREPLACE()](/reference/sharpmush-help/strreplace-function/#strreplace)
- [STRINSERT()](/reference/sharpmush-help/strinsert-function/#strinsert)
- [MID()](/reference/sharpmush-help/mid-function/#mid)
- [LDELETE()](/reference/sharpmush-help/ldelete-function/#ldelete)

</nav>

