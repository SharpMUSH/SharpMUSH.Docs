---
title: "@dump"
description: "SharpMUSH documentation for @dump"
sidebar:
  hidden: true
---

## @dump

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@dump`<br>
`@dump[/paranoid|/debug|/nofork] [<check interval>]`

Wizard-only. Takes a backup of the world, as `@backup` does. In PennMUSH, `@dump` writes the database
from memory to disk; a SharpMUSH game commits every change as it is made, so the game on disk is
already current and a copy of it is the dump. The switches and check interval are accepted for
PennMUSH code and ignored.

Connected wizards and royalty see dump_message as the copy starts and dump_complete when it is
written; other players see nothing. The dump events are raised (see [event dump](/reference/sharpmush-help/dump-events/#dump-events)). Scheduled copies run every SHARPMUSH_BACKUP_INTERVAL, a server
setting, rather than PennMUSH's dump_interval.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@backup](/reference/sharpmush-help/backup-command/#backup)
- [@shutdown](/reference/sharpmush-help/shutdown-command/#shutdown)
- [UPTIME()](/reference/sharpmush-help/uptime-function/#uptime)

</nav>

