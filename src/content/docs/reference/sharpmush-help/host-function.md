---
title: "host()"
description: "SharpMUSH documentation for host()"
sidebar:
  hidden: true
---

## host()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`host(<player|descriptor>)`

  Returns the hostname a player is connected from, as shown on the wizard WHO. This may be more reliable that get(`<player>`/lastsite) if the player has multple connections from different locations, and the function is called with a descriptor argument.

  The caller can use the function on himself, but using on any other player requires privileged power such as Wizard, Royalty or SEE_ALL.

  hostname() is an alias for host().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Connection functions](/reference/sharpmush-help/connection-functions/#connection-functions)
- [IPADDR()](/reference/sharpmush-help/ipaddr-function/#ipaddr)
- [LPORTS()](/reference/sharpmush-help/lports-function/#lports)

</nav>

