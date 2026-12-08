---
title: "addrlog()"
description: "SharpMUSH documentation for addrlog()"
sidebar:
  hidden: true
---

## addrlog()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`ADDRLOG([<count>, ]ip|hostname, <pattern>[, <osep>])`

  Searches the log of unique sites that have connected to the mush and returns a list of 'IPADDRESS HOSTNAME' pairs that match the given field with the given wildcard pattern, separated by `<osep>`, which defaults to |. If 'count' is given, returns the total number of matches instead.

  Restricted to See_all, Wizard, and Royalty objects.

  This function must be enabled (by the use_connlog @config option); if disabled, it returns #-1.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [connlog()](/reference/sharpmush-help/connlog-function/#connlog)
- [CONNRECORD()](/reference/sharpmush-help/connrecord-function/#connrecord)

</nav>

