---
title: "mailstats()"
description: "SharpMUSH documentation for mailstats()"
sidebar:
  hidden: true
---

## mailstats()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `mailstats([<player>])`
- `maildstats([<player>])`
- `mailfstats([<player>])`

The mail*stats() functions return data like @mail/*stats does. You either must use this on yourself, or you must be a wizard. The information will be joined together as a space separated list of numbers.

### Example
```sharp
> think mailstats(One)
<# sent> <# received>
> think mailfstats(One)
<# sent> <# sent unread> <# sent cleared> <# sent bytes> <# received>
<# received unread> <# received cleared> <# received bytes>
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [folderstats()](/reference/sharpmush-help/folderstats-function/#folderstats)

</nav>

