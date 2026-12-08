---
title: "pagerecall()"
description: "SharpMUSH documentation for pagerecall()"
sidebar:
  hidden: true
---

## pagerecall()

`pagerecall(<player list>[, <lines>[, <delimiter>]])`

Your last *\<lines\>* logged pages with the players in *\<player list\>*, oldest first, each as `page/recall` shows it but without a timestamp, joined by *\<delimiter\>* (`%r` by default). The players are matched as `page/recall` matches them (see [page recall](/reference/sharpmush-help/page/#page-recall)): as `page` matches recipients, then among the people in your own conversations by full objid or by the name your log gave them, so every list [pageconversations()](/reference/sharpmush-help/pageconversations-function/#pageconversations) returns recalls its conversation. A list of several is the group conversation with exactly those players. An empty *\<player list\>* is your latest pages across all your conversations. *\<lines\>* is 10 unless given, and at most 500; 0 returns as many as that. It returns nothing when there are no pages, `#-1 NO SUCH PLAYER` or `#-2 I DON'T KNOW WHICH ONE YOU MEAN` for a name that matches no one, or more than one connected player or logged partner, and `#-1 ARGUMENT MUST BE INTEGER` for a *\<lines\>* that is not a whole number of 0 or more.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [page functions](/reference/sharpmush-help/page-functions/#page-functions)

</nav>

