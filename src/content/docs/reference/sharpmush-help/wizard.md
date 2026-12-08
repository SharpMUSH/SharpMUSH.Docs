---
title: "WIZARD"
description: "SharpMUSH documentation for WIZARD"
sidebar:
  hidden: true
---

## WIZARD

**Flag: WIZARD (players)**

The WIZARD flag marks objects with administrative privileges. It is the `wizard` role: `@set <object>=WIZARD` assigns the role to the object and `@set <object>=!WIZARD` removes it, under the rules of [@role rank](/reference/sharpmush-help/role-command/#who-may-change-what), and `hasflag()` reports it for anything that holds the role, itself or through its account. See [roles flags](/reference/sharpmush-help/roles/#roles-flags-and-powers).

Wizards can:
* See and modify any object
* Use restricted commands
* Override most locks
* See hidden and dark players
* Bypass quota restrictions
* Set restricted flags and powers

With great power comes great responsibility!


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [roles](/reference/sharpmush-help/roles/#roles)
- [ROYALTY](/reference/sharpmush-help/royalty/#royalty)

</nav>

