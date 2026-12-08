---
title: "conn()"
description: "SharpMUSH documentation for conn()"
sidebar:
  hidden: true
---

## conn()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`conn(<player|descriptor>)`

  This function returns the number of seconds a player has been connected. `<player>` should be the full name of a player or a dbref. You can also use a `<descriptor>` to get connection information for a specific connection when a player is connected more than once. Wizards can also specify the descriptor of a connection which is still at the login screen.

  This function returns -1 for invalid `<player|descriptor>`s, offline players and players who are dark, if the caller is not able to see them.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Connection functions](/reference/sharpmush-help/connection-functions/#connection-functions)
- [CONNECTED](/reference/sharpmush-help/connected/#connected)
- [CONNTOTAL()](/reference/sharpmush-help/connstats-function/#conntotal)
- [IDLESECS()](/reference/sharpmush-help/idle-function/#idle)

</nav>

