---
title: "idle()"
description: "SharpMUSH documentation for idle()"
sidebar:
  hidden: true
---

## idle()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`idle(<player|descriptor>[, <precision>])`<br>
`idlesecs([<player|descriptor>[, <precision>]])`

  This function returns the number of seconds a player has been idle, much as WHO does. `<player name>` must be the full name of a player, or a player's dbref. You can also specify a `<descriptor>`, useful if a player is connected multiple times, or for connections which are still at the login screen. Players who are not connected have an idle time of "-1", as do dark wizards, when idle() is used on them by a non-priv'ed player.

  idlesecs() is the same as idle(), except that with no argument it returns your own idle time (that of your least idle connection).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Connection functions](/reference/sharpmush-help/connection-functions/#connection-functions)
- [CONN()](/reference/sharpmush-help/conn-function/#conn)

</nav>

