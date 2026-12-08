---
title: "pageconversations()"
description: "SharpMUSH documentation for pageconversations()"
sidebar:
  hidden: true
---

## pageconversations()

`pageconversations([<delimiter>])`

Your logged page conversations, the most recent first (at most 100), separated by *\<delimiter\>* (`|` by default). Each conversation is the objids of the others in it, separated by spaces, so it can be passed straight to [pagerecall()](/reference/sharpmush-help/pagerecall-function/#pagerecall). Objids, not names, so a conversation still recalls after someone in it is renamed, and never matches a newer player who took a recycled dbref. A conversation with yourself is your own objid. It returns nothing when you have no logged conversations.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [page functions](/reference/sharpmush-help/page-functions/#page-functions)

</nav>

