---
title: "SESSION"
description: "SharpMUSH documentation for SESSION"
sidebar:
  hidden: true
---

## SESSION

<p class="help-since">Since SharpMUSH 0.9.0</p>

`SESSION [<pattern>]`

The SESSION command is the same as the admin WHO, but instead of showing the host, it shows how many bytes each connection has moved: `Sent` is what the client sent to the game, `Recv` what the game sent to it, and `Pend` what has been written but not yet taken by the network. A connection whose counts the connection server did not report shows `-`. *&lt;pattern&gt;* limits the output, only showing players whose name begins with *&lt;pattern&gt;*, or whose names or aliases match *&lt;pattern&gt;* if it's a wildcard pattern.

Anyone who is not a wizard or royalty and lacks the See_All power gets the listing a mortal sees from [WHO](/reference/sharpmush-help/who/#who) instead.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [who](/reference/sharpmush-help/who/#who)

</nav>

