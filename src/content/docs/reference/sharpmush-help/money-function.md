---
title: "money()"
description: "SharpMUSH documentation for money()"
sidebar:
  hidden: true
---

## money()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`money(<integer>)`<br>
`money(<object>)`

  SharpMUSH does not track money, so money() always returns `#-1 NOT SUPPORTED` and tells you so. In PennMUSH it returns the name of an amount of money, or the pennies `<object>` holds. See [compatibility economy](/reference/sharpmush-help/compatibility-economy/#compatibility-economy).

  Example:
```sharp
> think money(me)
#-1 NOT SUPPORTED
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [score](/reference/sharpmush-help/score/#score)
- [@cost](/reference/sharpmush-help/cost-command/#cost)
- [COSTS](/reference/sharpmush-help/costs/#costs)
- [MONEY](/reference/sharpmush-help/money/#money)

</nav>

