---
title: "clock()"
description: "SharpMUSH documentation for clock()"
sidebar:
  hidden: true
---

## clock()

`clock(<channel>[/<locktype>][, <new lock>])`

- **clock()**: The key of one of *\<channel\>*'s locks. The lock type is a suffix on the channel argument, one of `JOIN` (the default), `SPEAK`, `MOD`, `SEE` or `HIDE`; anything else answers `#-1 NO SUCH LOCK TYPE`. You must be able to decompile the channel. See [@CHANNEL CLOCK](/reference/sharpmush-help/channel-clock-command/#channel-clock).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

