---
title: "@find"
description: "SharpMUSH documentation for @find"
sidebar:
  hidden: true
---

## @find

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@find [<name>][=<begin>, <end>]`

Displays the name and dbref of every room, thing, or player you control whose name matches `<name>`. If `<begin>` and `<end>` are given, @find will start at the `<begin>`th object in the database, and will not search past the `<end>`th object.

`@find` outputs the dbrefs found, separated by spaces.

You may wish to use the @search command instead, which can filter the results more complexly.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@search](/reference/sharpmush-help/search-command/#search)
- [lsearch()](/reference/sharpmush-help/lsearch-function/#lsearch)
- [@entrances](/reference/sharpmush-help/entrances-command/#entrances)

</nav>

