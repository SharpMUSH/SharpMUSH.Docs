---
title: "testlock()"
description: "SharpMUSH documentation for testlock()"
sidebar:
  hidden: true
---

## testlock()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`testlock(<key>, <victim>)`

  testlock() returns 1 if the `<victim>` would pass the lock defined in `<key>` as run by the caller, and 0 if it would fail.

  testlock() evaluates the lock from the caller's perspective.

  A `role^` or `perm^` key needs a `<victim>` whose roles you may see (see [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds)). For anyone else testlock() returns `#-1 PERMISSION DENIED`.

  Example:
```sharp
think testlock(TYPE^PLAYER&FLAG^WIZARD, *Gandalf)
1
think testlock(TYPE^PLAYER&FLAG^WIZARD, *Bilbo)
0
Note: You can escape the first character of <key> using double back slashes, for example, to check if a player has an attribute named +FOO with a value of BAR
think testlock(\\+FOO:BAR,*Walker)
0
```



<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [LOCK()](/reference/sharpmush-help/lock-function/#lock)
- [ELOCK()](/reference/sharpmush-help/elock-function/#elock)
- [LOCKFILTER()](/reference/sharpmush-help/lockfilter-function/#lockfilter)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [LOCKENCODE()](/reference/sharpmush-help/lockencode-function/#lockencode)

</nav>

