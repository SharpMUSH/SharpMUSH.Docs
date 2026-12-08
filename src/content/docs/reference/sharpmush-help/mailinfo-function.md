---
title: "mailinfo()"
description: "SharpMUSH documentation for mailinfo()"
sidebar:
  hidden: true
---

## mailinfo()

`mailinfo(<message>, <field>[, <player>])`

One field of the message: `from` (the sender's dbref, `#-1` when anonymous), `to` (the mailbox's player), `tolist` (the same player, as a number), `subject`, `time`, `body`, `size`, `flags` (as mailflags() gives them) or `read` (1 or 0). Another field answers `#-1 INVALID FIELD`.

```sharp
> think mailinfo(1,subject)
Meeting
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [tinymux mail functions](/reference/sharpmush-help/mux-mail-functions/#tinymux-mail-functions)

</nav>

