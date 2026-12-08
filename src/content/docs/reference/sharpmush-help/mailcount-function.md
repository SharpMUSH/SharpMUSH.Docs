---
title: "mailcount()"
description: "SharpMUSH documentation for mailcount()"
sidebar:
  hidden: true
---

## mailcount()

`mailcount([<player>])`<br>
`mailsize(<player>)`

- **mailcount()**: how many messages are in the inbox (folder 0), cleared ones included.
- **mailsize()**: the length of every message in the mailbox added up, plus 1 for each message.

```sharp
> think [mailcount()] [mailsize(me)]
3 93
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [tinymux mail functions](/reference/sharpmush-help/mux-mail-functions/#tinymux-mail-functions)

</nav>

