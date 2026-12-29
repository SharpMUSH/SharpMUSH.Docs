---
title: "permission()"
description: "SharpMUSH documentation for permission()"
sidebar:
  hidden: true
---

## permission()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`permission(<object>, <permission>)`

  Returns 1 if `<object>` holds `<permission>`, and 0 if not. The answer is the same one the game and the web portal use when that object tries the action, so softcode can check ahead of time instead of keeping its own list of staff. `<permission>` may be built in or one the game defined with `@permission/define`, such as `scene.close`. Any other name returns `#-1 NO SUCH PERMISSION`; @permission lists them all.

  You may ask only about an object whose roles you may see: yourself, and what you control. Staff may ask about anyone, and an object may ask about whoever its owner may. Otherwise the answer is `#-1 PERMISSION DENIED`. See [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds).

  Example:
```sharp
think permission(me, wiki.delete)
0
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HASROLE()](/reference/sharpmush-help/hasrole-function/#hasrole)
- [roles](/reference/sharpmush-help/roles/#roles)
- [@role](/reference/sharpmush-help/role-command/#role)
- [@permission](/reference/sharpmush-help/permission-command/#permission)
- [HASDEPOWER()](/reference/sharpmush-help/hasdepower-function/#hasdepower)
- [ROLES()](/reference/sharpmush-help/roles-function/#roles)

</nav>

