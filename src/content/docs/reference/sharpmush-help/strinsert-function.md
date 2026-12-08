---
title: "strinsert()"
description: "SharpMUSH documentation for strinsert()"
sidebar:
  hidden: true
---

## strinsert()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strinsert(<string>, <position>, <insert>)`

  This function returns `<string>`, with `<insert>` added before the `<position>` character in `<string>`. Note that the first character in `<string>` is numbered 0, not 1.

  If `<position>` is less than 0, an error is returned. If `<position>` is greater than the length of `<string>`, `<insert>` is appended to it.

  Examples:
```sharp
think strinsert(barbaz, 0, foo)
foobarbaz
think strinsert(Myname, 2, %b)
My name
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRDELETE()](/reference/sharpmush-help/strdelete-function/#strdelete)
- [INSERT()](/reference/sharpmush-help/insert-function/#insert)
- [STRREPLACE()](/reference/sharpmush-help/strreplace-function/#strreplace)
- [DELETE()](/reference/sharpmush-help/strdelete-function/#strdelete)
- [LINSERT()](/reference/sharpmush-help/insert-function/#insert)

</nav>

