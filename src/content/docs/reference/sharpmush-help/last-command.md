---
title: "@last"
description: "SharpMUSH documentation for @last"
---

<!-- help-article
{
  "corpus": "help",
  "id": "last-command",
  "lookup": "@last",
  "since": "1.0.0",
  "aliases": [
    "@dialect_last"
  ],
  "sections": []
}
-->
## @last

<p class="help-since">Since SharpMUSH 1.0.0</p>


`@last [<player>]`

@last shows where and when a player last connected, and where and when the last failed attempt to connect as them came from. Without a player, it shows your own. Only the player, those who control them, and wizards and royalty may see it.

It reads the LAST, LASTSITE and LASTFAILED attributes, so it shows the latest connect and failure, not a longer history. A player who is connected sees the connect they are on now. A failure is forgotten at the next successful connect.

@last is TinyMUX's and RhostMUSH's command, reached under those dialects (see [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config)); its own name everywhere is @dialect_last. Without a dialect, `@last <object>=<text>` sets the LAST attribute.

```sharp
> @last
Last connect: from client.example.com on Tue Nov 11 03:00:00 2026.
No failed connect since then.
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LAST](/reference/sharpmush-help/last/#last)
- [LASTSITE](/reference/sharpmush-help/lastsite/#lastsite)
- [connlog()](/reference/sharpmush-help/connlog-function/#connlog)

</nav>

