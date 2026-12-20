---
title: "Mail Threads"
description: "SharpMUSH documentation for Mail Threads"
sidebar:
  hidden: true
---

## Mail Threads

- `@mail/thread <msg #>`
- `@mail/thread <thread id>`

Every message belongs to a conversation, called a thread. A message sent to several players is one message in one thread. A reply joins the thread of the message it answers. A new message starts a thread of its own, and so does a forward.

`@mail/thread` lists the thread a message is in: every message in it that you sent or received, with replies indented below what they reply to. Mail you hold shows its folder and number, such as `0:13`. Replies you were not sent are not shown. In a client that shows links, each line opens its message; one you sent and do not hold opens with `@mail/review`. `@mail/thread` also takes the id [mailthread()](/reference/sharpmush-help/mailthread-function/#mailthread) returns.

### Example
Ann and Bob reply to each other on their own, then Ann replies to everyone:
```
> @mail/thread 13
=< Mail thread: Lunch >========================================
0:13 Bob to Ann, Cy * Sat Nov 28 00:45
|- Ann to Bob * Sat Nov 28 00:45
|  `- 0:14 Bob to Ann * Sat Nov 28 00:46
`- Ann to Bob, Cy * Sat Nov 28 00:46
===============================================================
4 messages.
```
Cy sees only `0:8 Bob to Ann, Cy` and Ann's reply to everyone under it.
