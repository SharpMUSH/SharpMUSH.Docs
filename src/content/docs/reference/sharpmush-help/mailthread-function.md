---
title: "mailthread()"
description: "SharpMUSH documentation for mailthread()"
sidebar:
  hidden: true
---

## mailthread()

<p class="help-since">Since SharpMUSH 1.1.2</p>


- `mailthread([<player>, ][<folder #>:]<mail message #>)`

mailthread() returns the id of the thread a message is in, which [@mail/thread](/reference/sharpmush-help/mail-threads/#mail-threads) takes. Every copy of a message, and every reply to it, has the same thread id.

### Example
```sharp
> think mailthread(6)
01a21f66-7e2c-79b0-b543-c4f7a4ceee69
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@mail/thread](/reference/sharpmush-help/mail-threads/#mail-threads)

</nav>

