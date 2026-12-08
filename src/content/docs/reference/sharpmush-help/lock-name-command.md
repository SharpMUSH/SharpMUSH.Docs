---
title: "@lock-name"
description: "SharpMUSH documentation for @lock-name"
sidebar:
  hidden: true
---

## @lock-name

### Name Locks
You can test for objects matching a given name by using the below format:

`@lock <object>=name^<pattern>`

It is similar to performing strmatch(%n,*&lt;pattern&gt;*), though will also match for a player/exit with *&lt;pattern&gt;* as one of its @aliases.

For example, to lock "Bob's Tools" to only people with a name beginning with Bob:
```sharp
@lock/use Bob's Tools=name^bob*
```
