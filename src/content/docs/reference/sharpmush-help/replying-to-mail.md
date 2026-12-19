---
title: "Replying to Mail"
description: "SharpMUSH documentation for Replying to Mail"
sidebar:
  hidden: true
---

## Replying to Mail

- `@mail/reply[/<switches>] <msg #>=<message>`
- `@mail/replyall[/<switches>] <msg #>=<message>`
- `@mail <msg #>=[<subject>/]<message>`

`@mail/reply` sends *&lt;message&gt;* to the sender of *<msg #>*. `@mail/replyall` sends it to the sender and to everyone else the sender addressed, except you. If the sender used a mail alias, the reply goes to that alias, and its members get it if you may use the alias.

The reply's subject is the original's with `Re: ` in front, added only once. To give another subject, use `@mail <msg #>=<subject>/<message>`. The reply joins the original's conversation (see [@mail/thread](/reference/sharpmush-help/mail-threads/#mail-threads)).

Switches:
* `/quote` - add the original below your message, each line starting with `> `
* `/urgent`, `/silent`, `/nosig`, `/noeval` - as for [@mail/send](/reference/sharpmush-help/sending-mail/#sending-mail)

Both switches also take the id of a message you hold in place of *<msg #>*, as the website does. The reply then answers that message even if your mail is renumbered. You can't reply to anonymous mail, or to mail whose sender no longer exists, but `@mail/replyall` still reaches the other recipients.

### Example
```
> @mail/replyall 4=Count me in.
[MAIL] Done: You sent your message to Bob.
[MAIL] Done: You sent your message to Ann.
```
