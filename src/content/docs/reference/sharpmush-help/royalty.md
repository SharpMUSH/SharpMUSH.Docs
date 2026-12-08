---
title: "ROYALTY"
description: "SharpMUSH documentation for ROYALTY"
sidebar:
  hidden: true
---

## ROYALTY

**Flag: ROYALTY (all types)**

The ROYALTY flag is the `royalty` role: `@set <object>=ROYALTY` assigns the role and `@set <object>=!ROYALTY` removes it, under the rules of [@role rank](/reference/sharpmush-help/role-command/#who-may-change-what), and `hasflag()` reports it for anything that holds the role, itself or through its account. See [roles flags](/reference/sharpmush-help/roles/#roles-flags-and-powers).

Royalty can:
* See and examine everything, without control
* Teleport anything anywhere
* Hear DARK players connect, with HEAR_CONNECT
* Idle without being disconnected
* Build without quota limits
* Set the flags reserved for royalty

The `royalty` role is guarded: only royalty and the roles above it that pass its guard control an object of royalty. See [roles guards](/reference/sharpmush-help/roles/#guarded-roles).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [roles](/reference/sharpmush-help/roles/#roles)
- [WIZARD](/reference/sharpmush-help/wizard/#wizard)

</nav>

