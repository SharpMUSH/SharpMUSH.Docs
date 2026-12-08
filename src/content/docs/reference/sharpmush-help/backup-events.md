---
title: "Backup Events"
description: "SharpMUSH documentation for Backup Events"
sidebar:
  hidden: true
---

## Backup Events
- **backup\`complete** (*name*, *bytes*)
- Triggered after `@backup` or a scheduled backup (SHARPMUSH_BACKUP_INTERVAL) has written a copy of the world. *&lt;name&gt;* is the copy's name, as `@backup/list` shows it, and *&lt;bytes&gt;* its size.

- **backup\`error** (*reason*)
- Triggered when a copy could not be written. *&lt;reason&gt;* is why, as `@backup` reports it.

%# is whoever ran `@backup`, or #1 for a scheduled copy.

### Example
```sharp
> &BACKUP`ERROR #9=@cemit Admin=Backup failed: %<reason>
```
