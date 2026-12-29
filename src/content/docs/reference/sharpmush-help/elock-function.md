---
title: "elock()"
description: "SharpMUSH documentation for elock()"
sidebar:
  hidden: true
---

## elock()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`elock(<object>[/<locktype>], <victim>)`

  elock() returns 1 if the `<victim>` would pass the @lock/`<locktype>` on `<object>`, and 0 if it would fail. Any locktype can be given, including user-defined "user:" @locks. If no `<locktype>` is given, it defaults to the Basic lock.

  You must be able to examine the lock, which means either that you must control `<object>`, it must be @set VISUAL, or the `<locktype>` lock must be @lset VISUAL.

  If the lock has a `role^` or `perm^` key, you must also be allowed to see the roles of `<victim>` (see [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds)). If you may not, elock() returns `#-1 PERMISSION DENIED`.

  Examples:
```sharp
@lock/drop Dancing Slippers=#0
think elock(Dancing Slippers/drop, Princess)
0
```

    > @lock/user:test map==*Fred|=*George<br>
    > think elock(map/test,*Snape)<br>
    0


<nav class="help-see-also" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)
- [TESTLOCK()](/reference/sharpmush-help/testlock-function/#testlock)
- [LOCKFILTER()](/reference/sharpmush-help/lockfilter-function/#lockfilter)
- [@lset](/reference/sharpmush-help/lset-command/#lset)
- [@lock/user:&lt;name&gt;]
- [LOCK()](/reference/sharpmush-help/lock-function/#lock)

</nav>

