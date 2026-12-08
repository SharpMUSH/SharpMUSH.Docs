---
title: "accountchars()"
description: "SharpMUSH documentation for accountchars()"
sidebar:
  hidden: true
---

## accountchars()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`accountchars(<player>)`

  Returns the objids of every character on the same account as `<player>`, lowest dbref first, `<player>` included. A character on no account returns only itself.

  It needs the `players.view` permission, unless you are `<player>` or another character on the same account, so a player can list their own characters.

  Example:
```sharp
think iter(accountchars(%#), name(%i0))
Ariel Brand
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ACCOUNT()](/reference/sharpmush-help/account-function/#account)
- [accounts](/reference/sharpmush-help/accounts/#accounts)

</nav>

