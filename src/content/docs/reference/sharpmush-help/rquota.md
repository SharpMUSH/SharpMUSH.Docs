---
title: "RQUOTA"
description: "SharpMUSH documentation for RQUOTA"
sidebar:
  hidden: true
---

## RQUOTA
  A player's remaining quota: their quota minus the objects they own. `examine` lists it on a player, counted as `examine` runs, and only wizards see it. It is never stored, so `get()` and the other attribute functions do not find it, and setting it does not change the quota; use `@quota/set`. A database import reads a stored RQUOTA to set the quota.

```
> examine *Alice/RQUOTA
RQUOTA [#1m+]: 11
```

Output: Alice may build 11 more objects.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@quota](/reference/sharpmush-help/quota-command/#quota)
- [@quota administrative quota changes](/reference/sharpmush-help/quota-command/#administrative-quota-changes)

</nav>

