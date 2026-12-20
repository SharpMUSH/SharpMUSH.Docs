---
title: "Mail"
description: "SharpMUSH documentation for Mail"
sidebar:
  hidden: true
---

## Mail

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `@mail[/<switches>] [<msg-list>[=<target>]]`
- `@mail[/<switches>] <player-list>=[<subject>/]<message>`

@mail invokes the built-in MUSH mailer, which allows players to send and receive mail. Pronoun/function substitution is performed on any messages you may try to send.

A *&lt;msg-list&gt;* is one of the following:
* A single msg # (ex: 3)
* A message range (ex: 2-5, -7, 3-)
* A folder number and message number/range (ex: 0:3, 1:2-5, 2:-7)
* A sender (ex: *paul)
* An age of mail in days (ex: ~3 (exactly 3), <2, >1)
* "days" here means 24-hour periods from the current time.
* One of the following: "read", "unread", "cleared", "tagged", "urgent", "folder" (all messages in the current folder), "all" (all messages in all folders).

Unless a folder is explicitly specified, or all is used, only messages in the current folder will be counted.

A *&lt;player-list&gt;* is a space-separated list of recipients, which may be:
* Player names
* Player dbref #'s
* Message #'s, in which case you send to the sender of that message
* An alias name (see [@malias](/reference/sharpmush-help/malias-command/#malias))


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL-SENDING](/reference/sharpmush-help/sending-mail/#sending-mail)
- [MAIL-REPLYING](/reference/sharpmush-help/replying-to-mail/#replying-to-mail)
- [MAIL-READING](/reference/sharpmush-help/reading-mail/#reading-mail)
- [MAIL-LINKS](/reference/sharpmush-help/mail-links/#mail-links)
- [MAIL-FOLDERS](/reference/sharpmush-help/mail-folders/#mail-folders)
- [@mail/fwd](/reference/sharpmush-help/sending-mail/#sending-mail)
- [MAIL-OTHER](/reference/sharpmush-help/mail-other/#other-mail-commands)
- [MAIL-ADMIN](/reference/sharpmush-help/mail-administration/#mail-administration)
- [@malias](/reference/sharpmush-help/malias-command/#malias)
- [MAIL-REVIEWING](/reference/sharpmush-help/reviewing-mail/#reviewing-mail)
- [@MAILQUOTA](/reference/sharpmush-help/mailquota-command/#mailquota)

</nav>

