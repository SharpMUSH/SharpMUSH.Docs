---
title: "lstats()"
description: "SharpMUSH documentation for lstats()"
sidebar:
  hidden: true
---

## lstats()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lstats([<player>])`

  This function returns the breakdown of objects in the database, in a format similar to "@stats". If `<player>` is "all" (the default), a breakdown is done for the entire database. Otherwise, the breakdown is returned for that particular player.

  Only wizards and those with the Search power can LSTATS() other players. For the whole database the list returned is in the format:<br>
  `<Total objects>` `<Rooms>` `<Exits>` `<Things>` `<Players>` `<Garbage>`<br>
  For a single player the garbage column is omitted:<br>
  `<Total objects>` `<Rooms>` `<Exits>` `<Things>` `<Players>`

  PennMUSH's own help lists six columns for both forms, but fun_lstats prints the garbage column
  only for the whole database; SharpMUSH follows the code. Garbage is the free numbers (see
  [garbage](/reference/sharpmush-help/garbage/#garbage)), and the whole database's total counts them.

  stats() is an alias for lstats().

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [lsearch()](/reference/sharpmush-help/lsearch-function/#lsearch)

</nav>

