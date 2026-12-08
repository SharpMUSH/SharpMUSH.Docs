---
title: "llockflags()"
description: "SharpMUSH documentation for llockflags()"
sidebar:
  hidden: true
---

## llockflags()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`llockflags(<object>[/<locktype>])`<br>
`llockflags()`

  If an `<object>` is given, llockflags() returns a space-separated list of the lock flags on `<object>`'s `<locktype>` lock, or Basic lock if no locktype is given. You must be able to examine the lock.

  Given no arguments, this function returns a space-separated list of all the names of all lock flags known to the server.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKFLAGS()](/reference/sharpmush-help/lockflags-function/#lockflags)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)
- [LOCK()](/reference/sharpmush-help/lock-function/#lock)
- [LLOCKS()](/reference/sharpmush-help/llocks-function/#llocks)
- [LOCKOWNER()](/reference/sharpmush-help/lockowner-function/#lockowner)
- [@lset](/reference/sharpmush-help/lset-command/#lset)
- [LOCKS()](/reference/sharpmush-help/llocks-function/#llocks)

</nav>

