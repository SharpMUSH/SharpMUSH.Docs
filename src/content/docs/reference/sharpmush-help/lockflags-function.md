---
title: "lockflags()"
description: "SharpMUSH documentation for lockflags()"
sidebar:
  hidden: true
---

## lockflags()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lockflags(<object>[/<locktype>])`<br>
`lockflags()`

  If an `<object>` is given, lockflags() returns a string consisting of the one-character abbreviations for all the lock flags on `<object>`'s `<locktype>` lock, or Basic lock if no locktype is given. You must be able to examine the lock.

  Given no arguments, this function returns a string consisting of all the flag letters the server knows.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LLOCKFLAGS()](/reference/sharpmush-help/llockflags-function/#llockflags)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)
- [LOCK()](/reference/sharpmush-help/lock-function/#lock)
- [LLOCKS()](/reference/sharpmush-help/llocks-function/#llocks)
- [LOCKOWNER()](/reference/sharpmush-help/lockowner-function/#lockowner)
- [@lset](/reference/sharpmush-help/lset-command/#lset)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [LOCKS()](/reference/sharpmush-help/llocks-function/#llocks)

</nav>

