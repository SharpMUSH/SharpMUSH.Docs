---
title: "hasrole()"
description: "SharpMUSH documentation for hasrole()"
sidebar:
  hidden: true
---

## hasrole()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`hasrole(<object>, <role>[, <at least>])`

  Returns 1 if `<object>` holds the role named `<role>`, and 0 if not. `<role>` is the role's short name as @role/list shows it. An object holds `everyone`, the roles assigned to it, and, for a character linked to an account, the account's roles. A player that is not a guest also holds `player`, and #1 holds `god`.

  With `<at least>` true, it returns 1 if `<object>` holds `<role>` or any role of a higher priority. `<role>` may then also be a staff role the game does not have (`helper`, `moderator`, `guildmaster`, `architect`, `councilor` or `immortal`), at its built-in priority; any other unknown role is `#-1 NO SUCH ROLE`.

  You may ask only about an object whose roles you may see: yourself, and what you control. Staff may ask about anyone, and an object may ask about whoever its owner may. Otherwise the answer is `#-1 PERMISSION DENIED`. See [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds).

  Examples:
```sharp
think hasrole(*Ariel, moderator)
1
think hasrole(*Ariel, royalty, 1)
1
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ROLES()](/reference/sharpmush-help/roles-function/#roles)
- [PERMISSION()](/reference/sharpmush-help/permission-function/#permission)
- [@role](/reference/sharpmush-help/role-command/#role)
- [BITTYPE()](/reference/sharpmush-help/bittype-function/#bittype)
- [isapproved()](/reference/sharpmush-help/isapproved-function/#isapproved)
- [roles](/reference/sharpmush-help/roles/#roles)

</nav>

