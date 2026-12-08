---
title: "@invformat"
description: "SharpMUSH documentation for @invformat"
sidebar:
  hidden: true
---

## @invformat
`@invformat <object>[=<format>]`

When set, this attribute is evaluated and displayed instead of the usual "You are carrying:" list of objects when `<object>` uses the "inventory" command. The dbrefs of the objects that would appear in the inventory are passed as %0 or `%<contents>`, and a list of their names as they would appear in the usual list, |-delimited, as %1 or `%<names>` (see [named arguments](/reference/sharpmush-help/named-arguments/#named-arguments)). If the result is empty, nothing is shown.

### Example
```sharp
> @invformat me=You're holding: [itemize(iter(%0, name(%i0), %b, |), |)]
> inventory
You're holding: Red Ball, Pickle, and Piano
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [inventory](/reference/sharpmush-help/inventory/#inventory)
- [@conformat](/reference/sharpmush-help/conformat-command/#conformat)
- [@exitformat](/reference/sharpmush-help/exitformat-command/#exitformat)
- [@nameformat](/reference/sharpmush-help/nameformat-command/#nameformat)
- [@descformat](/reference/sharpmush-help/descformat-command/#descformat)
- [@idescformat](/reference/sharpmush-help/idescformat-command/#idescformat)
- [i](/reference/sharpmush-help/inventory/#inventory)

</nav>

