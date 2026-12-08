---
title: "@elock"
description: "SharpMUSH documentation for @elock"
sidebar:
  hidden: true
---

## @elock

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@elock <object>[=<key>]`<br>
`@eunlock <object>`

@elock sets the Enter @lock for `<object>` to `<key>`, or clears the the lock if no `<key>`. is given. @eunlock removes the Enter @lock for `<object>`.

@elock and @eunlock are deprecated and uses of them should be replaced by<br>
`@lock/enter <object>[=<key>]`<br>
and<br>
`@lock/enter <object>`


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [enter](/reference/sharpmush-help/enter/#enter)
- [ENTER_OK](/reference/sharpmush-help/enter_ok/#enter_ok)

</nav>

