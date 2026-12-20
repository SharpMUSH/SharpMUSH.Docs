---
title: "Mail Links"
description: "SharpMUSH documentation for Mail Links"
sidebar:
  hidden: true
---

## Mail Links

In a client that shows links (the website, MXP, Pueblo), mail can be read by clicking:
* In a list, a message's number reads it. Its subject also reads it, and in a client with menus offers Thread and Clear (Restore for a cleared message).
* In a message you are reading, the subject is a menu with Thread and Clear (Restore for a cleared message).
* In [@mail/thread](/reference/sharpmush-help/mail-threads/#mail-threads), each line opens its message: your copy, or with `@mail/review` one you sent and do not hold.
* In [@mail/folder](/reference/sharpmush-help/mail-folders/#mail-folders), a folder's number makes it the current folder and its name lists its mail.
* The new-mail notice reads the new message, and the mail check when you connect lists each folder.

Links name a message by its id, so a link still reaches its message after other mail is filed or purged: `@mail <id>` reads your copy wherever it is filed. Other commands that take a *&lt;msg-list&gt;* take an id for that one message too, except [@mail/thread](/reference/sharpmush-help/mail-threads/#mail-threads), where an id names a thread; its links use the thread's id.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL-READING](/reference/sharpmush-help/reading-mail/#reading-mail)
- [@mail/reply](/reference/sharpmush-help/replying-to-mail/#replying-to-mail)

</nav>

