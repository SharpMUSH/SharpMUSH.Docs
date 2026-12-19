---
title: "@backup"
description: "SharpMUSH documentation for @backup"
---

<!-- help-article
{
  "corpus": "help",
  "id": "backup-command",
  "lookup": "@backup",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {"id": "copy", "heading": "How a copy is taken", "lookup": "@backup copy"},
    {"id": "retention", "heading": "Retention and scheduled copies", "lookup": "@backup retention"}
  ]
}
-->
## @backup

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@backup`<br>
`@backup/list`

Wizard-only. `@backup` takes a copy of the world, into a timestamped directory under the game's backup directory, and reports the name and size of what it wrote. `@dump` does the same. PennMUSH has no @backup: it holds the database in memory, and its `@dump` writes it out.

`@backup/list` reports the copies on disk, newest first, without taking one.

- [@backup copy](/reference/sharpmush-help/backup-command/#how-a-copy-is-taken): messages, events, and why the copy is a consistent snapshot
- [@backup retention](/reference/sharpmush-help/backup-command/#retention-and-scheduled-copies): how many copies are kept, and copies taken on an interval

### How a copy is taken

Connected wizards and royalty see dump_message as the copy starts and dump_complete when it is written, or `[GAME] Error: Database backup failed.` if it fails; other players see nothing. The dump and backup events are raised (see [event dump](/reference/sharpmush-help/dump-events/#dump-events) and [event backup](/reference/sharpmush-help/backup-events/#backup-events)).

The game keeps running throughout. The copy holds the world as it was the moment the copy started: everything saved before then is in it, nothing after. It is written aside and moved into place only once complete, so a backup tool reading the directory never sees a half-written one.

### Retention and scheduled copies

Older copies are deleted as new ones arrive, keeping 2 unless the server is set to keep more. Where the copies go, how many are kept, and whether one is also taken on an interval are set on the server process, not with `@config`: `SHARPMUSH_BACKUP_PATH`, `SHARPMUSH_BACKUP_KEEP` and `SHARPMUSH_BACKUP_INTERVAL` (such as `6h`). A scheduled copy warns connected wizards and royalty five minutes and one minute before it, with dump_warning_5min and dump_warning_1min.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@dump](/reference/sharpmush-help/dump-command/#dump)
- [@dbck](/reference/sharpmush-help/dbck-command/#dbck)
- [@shutdown](/reference/sharpmush-help/shutdown-command/#shutdown)
- [@storage](/reference/sharpmush-help/storage-command/#storage)
- [object snapshots](/reference/sharpmush-help/snapshots/#object-snapshots)

</nav>

