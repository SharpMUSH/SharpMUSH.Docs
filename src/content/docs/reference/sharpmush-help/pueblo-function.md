---
title: "pueblo()"
description: "SharpMUSH documentation for pueblo()"
sidebar:
  hidden: true
---

## pueblo()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`pueblo(<player|descriptor>)`

This function returns 1 if the given player or descriptor is currently Pueblo-enabled, and 0 otherwise. An MXP client is not a Pueblo client: it returns 0 unless the client also sent the Pueblo handshake. [TERMINFO()](/reference/sharpmush-help/terminfo-function/#terminfo) lists "mxp" for an MXP client.

If used on a player/descriptor which is not connected, pueblo() returns #-1 NOT CONNECTED. Mortals can only give a *&lt;descriptor&gt;* for their own connections (but can give any *&lt;player&gt;* arg), while See_All objects can check any descriptor.

When used with a *&lt;player&gt;* argument, the most recently active connection is used if the *&lt;player&gt;* is logged in more than once.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TERMINFO()](/reference/sharpmush-help/terminfo-function/#terminfo)
- [HTML()](/reference/sharpmush-help/html-function/#html)
- [pueblo](/reference/sharpmush-help/pueblo/#pueblo)

</nav>


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HTML](/reference/sharpmush-help/html/#html)
- [pueblo](/reference/sharpmush-help/pueblo/#pueblo)

</nav>

