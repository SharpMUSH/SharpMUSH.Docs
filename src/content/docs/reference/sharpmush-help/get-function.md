---
title: "get()"
description: "SharpMUSH documentation for get()"
sidebar:
  hidden: true
---

## get()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`get(<object>/<attribute>)`<br>
`xget(<object>, <attribute>)`

  These functions return the string stored in an `<object>`'s `<attribute>` attribute, without evaluating it. You must be able to examine the attribute. get() and xget() are identical, apart from the argument separator.

    Example:
```sharp
&test me=This is [a test].
think get(me/test)
This is [a test].
```

  `<object>` can be an account's `#acct:<key>`, which [account()](/reference/sharpmush-help/account-function/#account) returns. Its characters and staff with `players.view` read it; see [accounts attribute permissions](/reference/sharpmush-help/accounts/#who-reads-and-writes-account-attributes).

    Example:
```sharp
think get(account(me)/XP)
10
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HASATTR()](/reference/sharpmush-help/hasattr-function/#hasattr)
- [VISIBLE()](/reference/sharpmush-help/visible-function/#visible)
- [accounts attributes](/reference/sharpmush-help/accounts/#account-attributes)
- [u()](/reference/sharpmush-help/u-function/#u)
- [DEFAULT()](/reference/sharpmush-help/default-function/#default)
- [UDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)

</nav>

