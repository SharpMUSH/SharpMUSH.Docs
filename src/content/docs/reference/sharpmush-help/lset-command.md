---
title: "@lset"
description: "SharpMUSH documentation for @lset"
sidebar:
  hidden: true
---

## @lset

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@lset <object>/<lock type>=[!]<flag>`

This commands sets or clears flags on locks.<br>
Valid flags include:

- visual (v) This lock can be seen even if the object it's on isn't visual.
- no_inherit (i) This lock isn't inherited off of parents. All locks are set no_inherit by default.
- no_clone (c) This lock isn't copied by @clone.
- wizard (w) This lock can only be set by wizards.
- locked (+) This lock can only be set by the owner of the lock.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [LOCKFLAGS()](/reference/sharpmush-help/lockflags-function/#lockflags)
- [LLOCKFLAGS()](/reference/sharpmush-help/llockflags-function/#llockflags)
- [LSET()](/reference/sharpmush-help/lset-function/#lset)
- [ELOCK()](/reference/sharpmush-help/elock-function/#elock)
- [Lock Types](/reference/sharpmush-help/locktypes/#lock-types)

</nav>

