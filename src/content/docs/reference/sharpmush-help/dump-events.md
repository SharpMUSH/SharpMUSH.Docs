---
title: "Dump Events"
description: "SharpMUSH documentation for Dump Events"
sidebar:
  hidden: true
---

## Dump Events
A SharpMUSH game writes every change to disk as it happens, so its dump is a backup: `@backup` and `@dump` take one at once, and the server takes one every SHARPMUSH_BACKUP_INTERVAL when that is set, raising dump\`5min and dump\`1min five minutes and one minute before. Each is raised only when the interval is longer than it. Their messages, dump_warning_5min and dump_warning_1min, are empty by default; set, they go to connected wizards and royalty.

- **dump\`5min** (*message*, *forking*)
- A scheduled backup will be taken in 5 minutes.
- **dump\`1min** (*message*, *forking*)
- A scheduled backup will be taken in 1 minute.
- **dump\`complete** (*message*, *forking*)
- A backup was written.
- **dump\`error** (*message*, *forking*, *status*)
- A backup could not be written. You might want this to alert any admin on.

*&lt;message&gt;* is the message connected wizards and royalty are shown: dump_warning_5min, dump_warning_1min, dump_complete, or for dump\`error "Database backup failed.". dump\`5min and dump\`1min are raised even when their message is empty, as it is by default. *&lt;forking&gt;* is always 0: a backup never forks. *&lt;status&gt;* is "PERROR " followed by the reason the backup failed.

The standard messages are still shown when these events are set. To turn one off, set it to an empty string with `@config/set` or in mush.cnf. %# is whoever ran `@backup` or `@dump`, or #1 for a scheduled backup. backup\`complete and backup\`error are raised alongside, with the copy's name and size.

### Example
```sharp
> &DUMP`ERROR #9=@cemit Admin=Save failed: %<status>
```
