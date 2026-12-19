---
title: "@channel other"
description: "SharpMUSH documentation for @channel other"
sidebar:
  hidden: true
---

## @channel other

- `@channel/recall[/quiet] <channel>[=<count>]`
- `@channel/title <channel>=<title>`
- `@channel/buffer <channel>=<size>`

`@channel/recall` displays the last *\<count\>* messages sent on *\<channel\>*, oldest first, between a `[CHAT] Recall from channel <name>` header and a `[CHAT] End recall` footer, with each line stamped with the time it was said. If *\<count\>* is not given, it shows the last 10; `=0` shows the whole buffer. A second right-hand argument (`@channel/recall <channel>=<count>,<start>`) starts the replay at the *\<start\>*th line of the buffer. The /quiet switch drops the timestamps, keeping the header and footer. You need not be a member to recall from a channel; being able to join it is enough.

`@channel/title` sets your title on *\<channel\>*. Your title appears in front of your name when you speak on the channel, if the channel is set to show titles. `@channel/title <channel>=` with nothing after the `=` clears it, and `@channel/title <channel>` with no `=` at all tells you what it currently is. A title may not be longer than the `chan_title_len` configuration setting, and may not contain a newline, a tab or a bell.

`@channel/buffer` sets the recall buffer size for *\<channel\>* to *\<size\>*. Only channel admins can do this. A size of 0 disables the recall buffer.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@channel joining](/reference/sharpmush-help/channel-joining-command/#channel-joining)
- [@CHANNEL ADMIN](/reference/sharpmush-help/channel-admin-command/#channel-admin)
- [@cset](/reference/sharpmush-help/cset-command/#cset)

</nav>

