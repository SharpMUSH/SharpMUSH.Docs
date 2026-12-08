---
title: "tr()"
description: "SharpMUSH documentation for tr()"
sidebar:
  hidden: true
---

## tr()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`tr(<string>, <find>, <replace>)`

  This function translates every character in `<string>` that exists in `<find>` to the character at an identical position in `<replace>`. Ranges of characters separated by -'s are accepted. `<find>` and `<replace>` must be the same length after expansion of ranges. If a character exists more than once in `<find>`, only the last instance will be counted. The example below is the common ROT-13 algorithm for lower case strings, demonstrated with every letter explicitly listed, and with the equivalent but briefer character ranges. Literal -'s can be in `<find>` and `<replace>` if they are the first or last characters in the arguments.

   Examples:
```sharp
say tr(hello,abcdefghijklmnopqrstuvwxyz,nopqrstuvwxyzabcdefghijklm)
You say, "uryyb"
say tr(uryyb, a-z, n-za-m)
You say, "hello"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MERGE()](/reference/sharpmush-help/merge-function/#merge)
- [SPLICE()](/reference/sharpmush-help/splice-function/#splice)
- [STRIP()](/reference/sharpmush-help/strip-function/#strip)

</nav>

