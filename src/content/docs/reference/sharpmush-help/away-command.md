---
title: "@away"
description: "SharpMUSH documentation for @away"
sidebar:
  hidden: true
---

## @away
`@away <player>[=<message>]`

If `<message>` evaluates to something non-null, it is shown to anyone who pages `<player>` while `<player>` is not connected, in place of "`<player>` is not connected."

### Example
```sharp
> @away me=I'm not here, please send me @mail instead.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@idle](/reference/sharpmush-help/idle-command/#idle)
- [@haven](/reference/sharpmush-help/haven-command/#haven)

</nav>

