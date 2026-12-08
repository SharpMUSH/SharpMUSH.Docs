---
title: "CONNECTED"
description: "SharpMUSH documentation for CONNECTED"
sidebar:
  hidden: true
---

## CONNECTED

**Flag: CONNECTED (players)**

This flag is used internally by the MUSH to track whether a player is currently connected. It cannot be set or cleared manually.

Any object can use `hasflag(<player>, connected)` to see whether a player it can see is online. Be careful, when coding on a privileged object, not to give away the presence of hidden players!


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CONN()](/reference/sharpmush-help/conn-function/#conn)
- [LWHO()](/reference/sharpmush-help/lwho-function/#lwho)
- [MWHO()](/reference/sharpmush-help/mwho-function/#mwho)

</nav>

