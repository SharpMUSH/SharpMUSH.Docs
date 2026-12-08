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

`@mail/thread` lists the thread a message is in: every message in it that you sent or received, with each reply under the message it answers. A number such as `0:13` is the folder and number of your copy. A message without one is mail you sent and do not hold. Replies you were not sent are not shown. The last line gives the thread's id, which [mailthread()](/reference/sharpmush-help/mailthread-function/#mailthread) also returns and `@mail/thread` takes in place of a message number.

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
4 messages. Thread 01a21f9d-5ec1-7700-b6a9-ed0b1fdef88b
```
Cy sees only `0:8 Bob to Ann, Cy` and Ann's reply to everyone under it.
