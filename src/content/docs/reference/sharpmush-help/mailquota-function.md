---
title: "mailquota()"
description: "SharpMUSH documentation for mailquota()"
sidebar:
  hidden: true
---

## mailquota()

`mailquota(<player>[, <type>])`<br>
`msizetot()`

- **mailquota()**: messages held and the most the player may hold (MAILQUOTA or mail_limit), messages saved and the most saved (0 and 0), messages sent and the most sent (-1, no limit). Types 1, 2 and 3 give one pair each. A player not found or not controlled gives -1 throughout.
- **msizetot()**: the length of every subject and message on the game, added up.

```sharp
> think mailquota(*Alice,3)
4 -1
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [rhostmush mail functions](/reference/sharpmush-help/rhost-mail-functions/#rhostmush-mail-functions)

</nav>

