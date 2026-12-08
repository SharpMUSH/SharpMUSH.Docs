---
title: "maillist()"
description: "SharpMUSH documentation for maillist()"
sidebar:
  hidden: true
---

## maillist()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `maillist([<player>, ]<message-list>)`

maillist() returns a list of all *&lt;player&gt;*'s @mail messages which match the given *&lt;message-list&gt;* (the same as @mail/list *&lt;message-list&gt;*). If no *&lt;player&gt;* is given, the executor's mail is matched. The *&lt;message-list&gt;* argument is described in [MAIL](/reference/sharpmush-help/mail/#mail).

### Examples
```sharp
> think maillist()
0:1 0:2 0:3
> think maillist(all)
0:1 0:2 0:3 1:1 1:2
> think maillist(1:)
1:1 1:2
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL](/reference/sharpmush-help/mail/#mail)
- [mailfrom()](/reference/sharpmush-help/mailfrom-function/#mailfrom)
- [mail()](/reference/sharpmush-help/mail-function/#mail)
- [MAILSUBJECT()](/reference/sharpmush-help/mailfrom-function/#mailfrom)

</nav>

