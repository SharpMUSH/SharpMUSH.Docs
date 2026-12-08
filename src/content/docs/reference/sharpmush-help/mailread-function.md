---
title: "mailread()"
description: "SharpMUSH documentation for mailread()"
sidebar:
  hidden: true
---

## mailread()

`mailread(<player>, <message>, <type>[, <mark>])`

One part of a message in the player's current folder. *\<message\>* is its number, or `new`, `unread` or `both` for the first unread one. Types: `B` text, `I` number, `S` subject, `F` sender's name, `T` recipient's name, `D` date, `C` 1 if the sender is connected, `G` NEW, OLD or MARKED, `?` FORWARD or nothing, `K` size, `U` nothing. Another type lists the letters. A true *\<mark\>* marks the message read and gives nothing.

```sharp
> think [mailread(*Bob,new,I)] [mailread(*Bob,1,G)]
2 OLD
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [rhostmush mail functions](/reference/sharpmush-help/rhost-mail-functions/#rhostmush-mail-functions)

</nav>

