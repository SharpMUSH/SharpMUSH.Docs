---
title: "pmatch()"
description: "SharpMUSH documentation for pmatch()"
sidebar:
  hidden: true
---

## pmatch()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`pmatch(<name>)`

  pmatch() attempts to find a player called `<name>`, which should be the full or partial name of a player (possibly prefixed with a "*") or a dbref. First, it checks to see if `<name>` is the dbref, full name, or alias of a player; if so, their dbref is returned. Otherwise, it checks for partial matches against the names of online players. If there are no matches, #-1 is returned. If there are multiple matches, pmatch() returns #-2. Otherwise, the matching player's dbref is returned.

  pmatch() does not check for the string "me". If you wish to do that, you should use locate (for example, locate(`<player>`, `<name>`, PFym)).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NUM()](/reference/sharpmush-help/num-function/#num)
- [NAMELIST()](/reference/sharpmush-help/namelist-function/#namelist)
- [locate()](/reference/sharpmush-help/locate-function/#locate)
- [PFIND()](/reference/sharpmush-help/pfind-function/#pfind)

</nav>

