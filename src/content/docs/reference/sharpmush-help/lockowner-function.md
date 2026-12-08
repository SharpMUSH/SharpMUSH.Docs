---
title: "lockowner()"
description: "SharpMUSH documentation for lockowner()"
sidebar:
  hidden: true
---

## lockowner()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lockowner(<object>[/<locktype>])`

  This function returns the dbref of the executor who set the `<locktype>` lock on `<object>`, or the Basic lock if no `<locktype>` is given. You must be able to examine the lock. Legacy locks with an unknown creator return `#-1`; absent or inaccessible locks return `#-1 NO SUCH LOCK`.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKFLAGS()](/reference/sharpmush-help/lockflags-function/#lockflags)
- [LLOCKFLAGS()](/reference/sharpmush-help/llockflags-function/#llockflags)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)
- [LOCK()](/reference/sharpmush-help/lock-function/#lock)
- [LLOCKS()](/reference/sharpmush-help/llocks-function/#llocks)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [LOCKS()](/reference/sharpmush-help/llocks-function/#llocks)
- [OWNER()](/reference/sharpmush-help/owner-function/#owner)

</nav>

