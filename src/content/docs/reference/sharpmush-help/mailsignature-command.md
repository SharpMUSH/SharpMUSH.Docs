---
title: "@mailsignature"
description: "SharpMUSH documentation for @mailsignature"
sidebar:
  hidden: true
---

## @mailsignature

- `@mailsignature <object>[=<signature>]`

When set, this attribute is evaluated and appended to any @mail messages sent by *\<object\>*, unless the @mail/nosig command is used.

### Example
```sharp
> @mailsignature me=%r%r-- %n%r%r[u(funny_quote)]
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL](/reference/sharpmush-help/mail/#mail)
- [MAIL-SENDING](/reference/sharpmush-help/sending-mail/#sending-mail)

</nav>

