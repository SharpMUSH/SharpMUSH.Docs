---
title: "Mail Events"
description: "SharpMUSH documentation for Mail Events"
sidebar:
  hidden: true
---

## Mail Events
- **mail\`received** (*recipient*, *sender*, *number*, *subject*, *urgent*, *thread*)
- Triggered after @mail is delivered to a player's mailbox, once for each recipient, before their MAILFILTER files it. *&lt;number&gt;* is the message's number in the recipient's inbox, *&lt;subject&gt;* keeps its colour, *&lt;urgent&gt;* is 1 for `@mail/urgent`, and *&lt;thread&gt;* is the conversation's id (see [@mail/thread](/reference/sharpmush-help/mail-threads/#mail-threads)). %# is the sender. The body is not passed: read it with mail() as the recipient if you need it.

### Example
```sharp
> &MAIL`RECEIVED #9=@cemit Admin=[name(%<sender>)] mailed [name(%<recipient>)]: %<subject>
```
