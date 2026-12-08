---
title: "attrib_set()"
description: "SharpMUSH documentation for attrib_set()"
sidebar:
  hidden: true
---

## attrib_set()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`attrib_set(<object>/<attrib>[, <value>])`

  Sets or clears an attribute. With a `<value>`, it sets the attribute, without one, it clears the attribute. This is an easier-to-read replacement for the set(`<object>`, `<attrib>`:`<value>`) notation, and a less destructive replacement for wipe() that won't destroy entire attribute trees in one shot.

  If there is a second argument, then attrib_set() will create an attribute, even if the second argument is empty (in which case attrib_set() will create an empty attribute). If the empty_attrs configuration option is off, the attribute will be set to a single space. This means that attrib_set(me/foo,%0) will _always_ create an attribute.

  It also sets an account's attributes, on the `#acct:<key>` that [account()](/reference/sharpmush-help/account-function/#account) returns, for staff with `players.moderate`.

  Example:
```sharp
think attrib_set(account(*Ariel)/XP, 12)[get(account(*Ariel)/XP)]
12
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SET()](/reference/sharpmush-help/set-function/#set)
- [@set](/reference/sharpmush-help/set-command/#set)
- [ATTRIB_SET#()](/reference/sharpmush-help/attrib_set-hash-function/#attrib_set)
- [accounts attributes](/reference/sharpmush-help/accounts/#account-attributes)
- [@_](/reference/sharpmush-help/attrib_set/#attrib_set)
- [SETTING-ATTRIBUTES](/reference/sharpmush-help/setting-attributes/#setting-attributes)
- [WIPE()](/reference/sharpmush-help/wipe-function/#wipe)

</nav>

