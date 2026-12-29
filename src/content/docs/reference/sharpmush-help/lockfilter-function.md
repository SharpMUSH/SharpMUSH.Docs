---
title: "lockfilter()"
description: "SharpMUSH documentation for lockfilter()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "lockfilter-function",
  "lookup": "lockfilter()",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {"id": "examples", "heading": "Examples", "lookup": "lockfilter examples"}
  ]
}
-->
## lockfilter()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lockfilter(<key>, <dbrefs>[, <delim>])`

lockfilter() goes through `<dbrefs>` and tests them all against the lock `<key>`, returning a list of all dbrefs that pass the `<key>`.

`<key>` is evaluated from the caller's perspective. A `role^` or `perm^` key needs dbrefs whose roles you may see (see [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds)). If any of them is not, lockfilter() returns `#-1 PERMISSION DENIED`.

This is equivalent to `filter(#lambda/testlock\(<key>\, \%0\), <dbrefs>)` but much more efficient, as the lock `<key>` is only parsed/compiled once.

`<delim>` defaults to a space, and is the delimiter of `<dbrefs>` and the list returned by lockfilter().

- [lockfilter examples](/reference/sharpmush-help/lockfilter-function/#examples): filtering connected players by name, flag and attribute

### Examples

All male players whose names start with W:

```sharp
> think iter(lockfilter(NAME^W*&SEX:M*,lwho()),name(%i0))
Walker WalkerBot Wilco
```

All connected wizards and royalty:

```sharp
> think iter(lockfilter(FLAG^WIZARD|FLAG^ROYALTY,lwho()),name(%i0))
Sketch Viila Tanaku Raevnos
```

All players with an AGE attribute over 20:

```sharp
> think lockfilter(age:>20,lwho())
#123 #456 #789
```

A backslash before a character in an attribute name makes it part of the name, so an attribute named +FOO is not read as a carry key. Write two backslashes, since `<key>` is evaluated first. All connected players whose +FOO attribute is BAR:

```sharp
> think map(#apply/name,lockfilter(\\+FOO:BAR,lwho()))
Mike Walker Qon
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [LOCK()](/reference/sharpmush-help/lock-function/#lock)
- [ELOCK()](/reference/sharpmush-help/elock-function/#elock)
- [lock keys](/reference/sharpmush-help/lock-keys/#lock-keys)
- [FILTER()](/reference/sharpmush-help/filter-function/#filter)
- [TESTLOCK()](/reference/sharpmush-help/testlock-function/#testlock)
- [FILTERBOOL()](/reference/sharpmush-help/filter-function/#filter)

</nav>

