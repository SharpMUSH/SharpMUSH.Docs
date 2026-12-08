---
title: "KEEPALIVE"
description: "SharpMUSH documentation for KEEPALIVE"
sidebar:
  hidden: true
---

## KEEPALIVE

**Flag: KEEPALIVE (players)**

A KEEPALIVE player's telnet connection is sent a telnet NOP when nothing has been sent to it for keepalive_timeout seconds. Some routers drop a connection that has been quiet for a while; the NOP keeps it open. The client shows nothing.

Only connections whose client has negotiated a telnet option get the NOP, and not after `@sockset telnet=no`.

KEEPALIVE does not stop the game disconnecting an idle player. That depends on the idle_timeout option and the Idle power, which wizards and royalty also have.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@power](/reference/sharpmush-help/power-command/#power)
- [@config limits](/reference/sharpmush-help/config-limits-command/#config-limits)
- [IDLE](/reference/sharpmush-help/idle/#idle)

</nav>

