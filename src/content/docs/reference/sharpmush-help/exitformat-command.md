---
title: "@exitformat"
description: "SharpMUSH documentation for @exitformat"
sidebar:
  hidden: true
---

## @exitformat
`@exitformat <object>[=<format>]`

When set, the exitformat attribute is evaluated and shown in place of the "Obvious exits" list for a room. (It has no meaning when set on other types of object.) The dbrefs of the exits which would appear in the default "Obvious exits" list is passed to the attribute as %0, and by name as `%<exits>` (see [named arguments](/reference/sharpmush-help/named-arguments/#named-arguments)), as a space-separated list; you can use lexits(me) to get all the exits in the room.

Q-registers (set via setq() and similar functions) are inherited from the @conformat.

### Example
```sharp
> @exitformat here=Exits: [itemize(iter(%0, name(%i0)))]
```

The same, reading the exits by name:
```sharp
> @exitformat here=Exits: [itemize(iter(%<exits>, name(%i0)))]
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TRANSPARENT](/reference/sharpmush-help/transparent/#transparent)
- [@conformat](/reference/sharpmush-help/conformat-command/#conformat)
- [@nameformat](/reference/sharpmush-help/nameformat-command/#nameformat)
- [@descformat](/reference/sharpmush-help/descformat-command/#descformat)
- [@idescformat](/reference/sharpmush-help/idescformat-command/#idescformat)
- [@invformat](/reference/sharpmush-help/invformat-command/#invformat)

</nav>

