---
title: "Database Events"
description: "SharpMUSH documentation for Database Events"
sidebar:
  hidden: true
---

## Database Events
- **db\`dbck**
- Triggered when `@dbck` has read the newest backup through without a fault. SharpMUSH keeps its links consistent as it writes them, so its check reads the copy you would restore instead of the live world. %# is whoever ran `@dbck`.
- **db\`purge**
- Triggered after the scheduled purge of destroyed objects, every purge_interval.
- **db\`wcheck**
- Triggered after the scheduled @warnings check of every object, every warn_interval.

**Note**: These events are only triggered after the scheduled runs, and not when someone runs `@purge` or `@wcheck`. %# is #1.
