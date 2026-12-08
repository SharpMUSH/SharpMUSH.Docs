---
title: "llocks()"
description: "SharpMUSH documentation for llocks()"
sidebar:
  hidden: true
---

## llocks()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`llocks([<object>])`<br>
`locks(<object>)`

`llocks() and locks() both list @locks set on <object>, including user-defined locks (prefixed with USER:)`

  If no object is given, llocks() returns all the predefined lock types available.

  Example:
```sharp
@lock me==me
@lock/use me==me
@lock/user:itsme me==me
th llocks(me)
Basic USER:ITSME Use
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCK()](/reference/sharpmush-help/lock-function/#lock)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)
- [LOCKFLAGS()](/reference/sharpmush-help/lockflags-function/#lockflags)
- [LLOCKFLAGS()](/reference/sharpmush-help/llockflags-function/#llockflags)
- [LOCKOWNER()](/reference/sharpmush-help/lockowner-function/#lockowner)

</nav>

