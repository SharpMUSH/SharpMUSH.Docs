---
title: "feedrecall()"
description: "SharpMUSH documentation for feedrecall()"
sidebar:
  hidden: true
---

## feedrecall()

`feedrecall(<feed>, <count>[, <after id>])`

The ids of the feed's newest *\<count\>* stored lines, oldest first, separated by spaces; 0 is every line kept. With *\<after id\>*, only lines after it, so `feedrecall(<feed>, 20, feedmember(<feed>, %#, joined_at))` starts no earlier than when the player joined. Read each line with [feedmsg()](/reference/sharpmush-help/feedmsg-function/#feedmsg).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [feed functions](/reference/sharpmush-help/feed-functions/#feed-functions)

</nav>

