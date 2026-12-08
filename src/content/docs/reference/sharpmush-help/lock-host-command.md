---
title: "@lock-host"
description: "SharpMUSH documentation for @lock-host"
sidebar:
  hidden: true
---

## @lock-host

### Host Locks

You can check to make sure an object is owned by a player connected from a specific host or IP address using the following:

`@lock <object>=ip^<ipaddress>`<br>
`@lock <object>=hostname^<hostname>`

*&lt;ipaddress&gt;* and *&lt;hostname&gt;* can contain wildcards. *&lt;object&gt;* must be able to see the LASTIP attribute (for ip locks) or LASTSITE attribute (for hostname locks) on the enactor's owner.

For example:
```sharp
@lock <object>=ip^127.0.0.1
```
This locks *&lt;object&gt;* to players (and the objects of players) currently connected from the computer the MUSH is running on.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [IPADDR()](/reference/sharpmush-help/ipaddr-function/#ipaddr)
- [HOST()](/reference/sharpmush-help/host-function/#host)
- [LASTSITE](/reference/sharpmush-help/lastsite/#lastsite)

</nav>

