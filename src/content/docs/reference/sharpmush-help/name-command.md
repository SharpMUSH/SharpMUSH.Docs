---
title: "@name"
description: "SharpMUSH documentation for @name"
sidebar:
  hidden: true
---

## @name

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@name <object>=<new name>`<br>
`@name <player|exit>=<new name>[;<alias1>[;<aliasN>]]`

Changes the name of `<object>` to `<new name>`.

Players can change their name to anything valid which is not currently in use by another player, as a name or alias. (They can change their name to something from their own @alias.)

You can change the alias for a player or exit while renaming it, by giving the alias(es) after the new name, each separated by a semicolon. If the name is followed by a semicolon with no aliases, the existing alias will be cleared instead.

When `<object>`'s name is changed, its ONAME and ANAME verb attributes will be triggered. See [@ONAME](/reference/sharpmush-help/oname-command/#oname) for details.

### Examples
```sharp
> @name here=My Room
Name set.
> @name me=Mike;Michael;m
Alias set.
Name set.
> @name me=Obi Wan;
Alias removed.
Name set.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@alias](/reference/sharpmush-help/alias-command/#alias)
- [@ONAME](/reference/sharpmush-help/oname-command/#oname)
- [NAME()](/reference/sharpmush-help/name-function/#name)
- [FULLNAME()](/reference/sharpmush-help/fullname-function/#fullname)
- [@aname](/reference/sharpmush-help/oname-command/#oname)

</nav>


Config options: player_name_spaces, player_name_len, only_ascii_in_names
