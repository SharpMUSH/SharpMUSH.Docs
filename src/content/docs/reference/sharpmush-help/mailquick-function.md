---
title: "mailquick()"
description: "SharpMUSH documentation for mailquick()"
sidebar:
  hidden: true
---

## mailquick()

`mailquick(<player>[, <folder>[, <type>]])`

Counts of the messages in *\<folder\>*, the current folder when it is empty. Type 0, the default, gives total, new, unread, old, marked and saved. Type 1 gives old, new and marked, with the marked among the old; type 2 the total; type 3 old, new and marked, with the marked apart. A folder that does not exist counts nothing. For a player you do not control, every count is -1.

```sharp
> think mailquick(*Bob)
3 1 0 1 1 0
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [rhostmush mail functions](/reference/sharpmush-help/rhost-mail-functions/#rhostmush-mail-functions)

</nav>

