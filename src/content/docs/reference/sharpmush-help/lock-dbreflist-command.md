---
title: "@lock-dbreflist"
description: "SharpMUSH documentation for @lock-dbreflist"
sidebar:
  hidden: true
---

## @lock-dbreflist

### List Lock
You can test to see if the enactor is a member of a space-separated list of dbrefs or objids on an attribute on the object, with:

`@lock <object>=dbreflist^<attributename>`

For example:
```sharp
&allow Commands = #1 #7 #23 #200:841701384
&deny commands = #200 #1020
@lock/use commands = !dbreflist^deny & dbreflist^allow 
```
