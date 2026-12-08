---
title: "Sending Mail"
description: "SharpMUSH documentation for Sending Mail"
sidebar:
  hidden: true
---

## Sending Mail

- `@mail[/switch] <player-list>=[<subject>]/<msg>`
* This sends the message *&lt;msg&gt;* to all players in *&lt;player-list&gt;*.
* If no subject is given, the message subject is the beginning of the message itself. To include a literal / in the subject, double it up (//).
* All function substitutions are valid in *&lt;msg&gt;* including mail(#) which will allow you to forward mail you have received to other users.

The following switches are available:
* `/send` - same as no switch
* `/urgent` - mail is marked as "Urgent"
* `/silent` - no notification to sender that mail was sent
* `/nosig` - no mail signature
* `/noeval` - `<player-list>`, `<subject>` and `<msg>` are not evaluated
* `/quick` - TinyMUX's form, `@mail/quick <player-list>/<subject>=<msg>`: the subject sits on the left

If you have an [@mailsignature](/reference/sharpmush-help/mailsignature-command/#mailsignature) attribute set on yourself, its contents will be evaluated and appended to the message unless the /nosig switch is given.

To write a longer message a line at a time, with prompts for its recipients and subject, use [+compose](/reference/sharpmush-help/plus-compose/#compose) where the game has it.

A message number in *&lt;player-list&gt;* replies to its sender; see [MAIL-REPLYING](/reference/sharpmush-help/replying-to-mail/#replying-to-mail).

- `@mail/fwd <msg-list>=<player-list>`
* This sends a copy of all the messages in *&lt;msg-list&gt;* to all the players in *&lt;player-list&gt;*. The copy will appear to have been sent by you (not the original sender), and its status will be "Forwarded". `/forward` is the same switch.
