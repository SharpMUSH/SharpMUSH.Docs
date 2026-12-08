---
title: "roles()"
description: "SharpMUSH documentation for roles()"
sidebar:
  hidden: true
---

## roles()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`roles(<object>[, <category>])`

  Returns the short names of the roles `<object>` holds, its own and its account's, highest priority first, with `everyone` last. With `<category>`, only the roles in that category.

  A player holding `game.hide.roles` hides its roles from players ranked below it, and they get only `everyone`; hasrole() still answers them. See [roles](/reference/sharpmush-help/roles/#roles).

  Example:
```sharp
think roles(*Ariel)
moderator player everyone
think roles(*Ariel,Staff)
moderator
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HASROLE()](/reference/sharpmush-help/hasrole-function/#hasrole)
- [PERMISSION()](/reference/sharpmush-help/permission-function/#permission)
- [@role](/reference/sharpmush-help/role-command/#role)
- [BITTYPE()](/reference/sharpmush-help/bittype-function/#bittype)
- [roles](/reference/sharpmush-help/roles/#roles)

</nav>

