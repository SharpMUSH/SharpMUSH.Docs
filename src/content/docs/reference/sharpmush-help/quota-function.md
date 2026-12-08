---
title: "quota()"
description: "SharpMUSH documentation for quota()"
sidebar:
  hidden: true
---

## quota()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`quota(<player>)`

  Returns the player's quota, the maximum number of objects they can create if quotas are in effect. Returns 99999 for players with the No_Quota @power, so it's safe to use in numerical comparisons.

  You must control `<player>` or have the See_All or Quotas @powers to use this function.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@quota](/reference/sharpmush-help/quota-command/#quota)
- [@quota administrative quota changes](/reference/sharpmush-help/quota-command/#administrative-quota-changes)
- [QUOTAS](/reference/sharpmush-help/quotas/#quotas)
- [@power](/reference/sharpmush-help/power-command/#power)
- [HASQUOTA()](/reference/sharpmush-help/hasquota-function/#hasquota)

</nav>

