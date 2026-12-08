---
title: "@lock/user"
description: "SharpMUSH documentation for @lock/user"
sidebar:
  hidden: true
---

## @lock/user

### User-defined Locks
User-defined locks have no hardcoded meaning. They allow you to set locks for any purpose, which you can test using the elock() function. *&lt;name&gt;* can be anything which is a valid attribute name. For example, in a combat system you might use a "wield" @lock on weapons, similar to:

```sharp
> @lock/user:wield War Hammer=strength:>20
```

and then test it with `elock(War Hammer/wield, %#)`.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ELOCK()](/reference/sharpmush-help/elock-function/#elock)
- [valid()](/reference/sharpmush-help/valid-function/#valid)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [lock keys](/reference/sharpmush-help/lock-keys/#lock-keys)

</nav>

