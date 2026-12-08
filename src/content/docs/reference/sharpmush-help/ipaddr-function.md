---
title: "ipaddr()"
description: "SharpMUSH documentation for ipaddr()"
sidebar:
  hidden: true
---

## ipaddr()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`ipaddr(<player|descriptor>)`

  Returns the IP address of the connected player or descriptor. This may be more reliable than get(`<player>`/lastip) if the player has multple connections from different locations, and the function is called with a descriptor argument.

  The caller can use the function on himself, but using on any other player requires privileged power such as Wizard, Royalty or SEE_ALL.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Connection functions](/reference/sharpmush-help/connection-functions/#connection-functions)
- [HOST()](/reference/sharpmush-help/host-function/#host)
- [LPORTS()](/reference/sharpmush-help/lports-function/#lports)

</nav>

