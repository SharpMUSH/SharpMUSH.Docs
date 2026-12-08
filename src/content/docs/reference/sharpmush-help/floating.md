---
title: "FLOATING"
description: "SharpMUSH documentation for FLOATING"
sidebar:
  hidden: true
---

## FLOATING

**Flag: FLOATING (rooms)**

A FLOATING room counts as connected, and so does every room its exits lead to. `@dbck` and each scheduled purge (see '@config purge_interval') tell the owner of every room that can't be reached through exits from the base room or a FLOATING room. A room isn't reported if it, or its owner, is set NO_WARN, or if it has exits of its own while exits_connect_rooms is on.

Set FLOATING on the first room of an area that isn't linked to the grid yet, to stop the warnings for every room in it.

Example:
```
> @set here=FLOATING
```

Output:
```
Room Zero - FLOATING set.
```
