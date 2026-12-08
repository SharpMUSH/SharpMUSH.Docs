---
title: "pfind()"
description: "SharpMUSH documentation for pfind()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "pfind-function",
  "lookup": "pfind()",
  "since": "0.9.0",
  "aliases": [
    "pfind"
  ],
  "sections": []
}
-->
## pfind()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`pfind(<name>)`

Works like [pmatch()](/reference/sharpmush-help/pmatch-function/#pmatch), except that a dbref finds any object, not only a player. `pfind(#0)` finds room #0, where `pmatch(#0)` finds no player. `pfind(me)` finds you. A dbref written with `*`, as in `pfind(*#0)`, finds only a player. Unlike pmatch(), pfind() never sends you a message: a dbref without `*` that matches nothing returns `#-1`, and anything else that matches nothing returns `#-1 NO MATCH`.

This function comes from TinyMUX.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [PMATCH()](/reference/sharpmush-help/pmatch-function/#pmatch)
- [LOCATE()](/reference/sharpmush-help/locate-function/#locate)

</nav>

