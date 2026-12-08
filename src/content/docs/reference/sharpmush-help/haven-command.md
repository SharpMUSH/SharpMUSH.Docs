---
title: "@haven"
description: "SharpMUSH documentation for @haven"
sidebar:
  hidden: true
---

## @haven
`@haven <player>[=<message>]`

When someone tries to page `<player>` and cannot, either because `<player>` is set HAVEN or because of `<player>`'s page lock, they are shown `<message>`, if it evaluates to something non-null.

### Example
```sharp
> @set me=HAVEN
> @haven me=I'm AFK and can't answer pages. Please @mail instead.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HAVEN](/reference/sharpmush-help/haven/#haven)
- [page](/reference/sharpmush-help/page/#page)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [@away](/reference/sharpmush-help/away-command/#away)
- [@idle](/reference/sharpmush-help/idle-command/#idle)
- [@lock/interact](/reference/sharpmush-help/lockpage-command/#lockpage)

</nav>

