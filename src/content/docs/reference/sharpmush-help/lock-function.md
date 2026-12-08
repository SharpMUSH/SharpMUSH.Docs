---
title: "lock()"
description: "SharpMUSH documentation for lock()"
sidebar:
  hidden: true
---

## lock()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lock(<object>[/<locktype>][, <new value>])`

  lock() returns the text string equivalent of the @lock on `<object>`. `<locktype>` can be any valid switch for @lock ("Enter", "user:foo", etc) and defaults to "Basic". You must be able to examine the lock.

  If a `<new value>` is given, lock() attempts to change the lock as @lock would first. You must control the object.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [ELOCK()](/reference/sharpmush-help/elock-function/#elock)
- [LOCKFLAGS()](/reference/sharpmush-help/lockflags-function/#lockflags)
- [LLOCKFLAGS()](/reference/sharpmush-help/llockflags-function/#llockflags)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)
- [LLOCKS()](/reference/sharpmush-help/llocks-function/#llocks)
- [LOCKOWNER()](/reference/sharpmush-help/lockowner-function/#lockowner)
- [LOCKFILTER()](/reference/sharpmush-help/lockfilter-function/#lockfilter)
- [LOCKENCODE()](/reference/sharpmush-help/lockencode-function/#lockencode)

</nav>

