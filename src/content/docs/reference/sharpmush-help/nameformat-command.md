---
title: "@nameformat"
description: "SharpMUSH documentation for @nameformat"
sidebar:
  hidden: true
---

## @nameformat
`@nameformat <object>[=<format>]`

When set, this attribute is evaluated and displayed in place of `<object>`'s name, when objects inside `<object>` "look". The room's dbref is passed as %0 or `%<object>`, and the default-formatted name (as it would be displayed with no @nameformat set) is passed as %1 or `%<name>`. Each is passed by position and by name (see [named arguments](/reference/sharpmush-help/named-arguments/#named-arguments)).

@nameformat is not used when people who are outside the object look at it.

Q-registers (set via setq() and similar functions) are passed on from the nameformat to the other @*format attributes used for formatting "look" output. Use localize() if you don't want this behaviour.

### Example
Show the room's zone after its name.
```sharp
> @nameformat here = %1 [if(zone(%0),<[name(zone(%0))]>)]
```

The same, reading the arguments by name:
```sharp
> @nameformat here = %<name> [if(zone(%<object>),<[name(zone(%<object>))]>)]
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [look](/reference/sharpmush-help/look/#look)
- [@exitformat](/reference/sharpmush-help/exitformat-command/#exitformat)
- [@conformat](/reference/sharpmush-help/conformat-command/#conformat)
- [@descformat](/reference/sharpmush-help/descformat-command/#descformat)
- [@nameaccent](/reference/sharpmush-help/nameaccent-command/#nameaccent)
- [@invformat](/reference/sharpmush-help/invformat-command/#invformat)
- [@idescformat](/reference/sharpmush-help/idescformat-command/#idescformat)
- [INAME()](/reference/sharpmush-help/iname-function/#iname)
- [@moniker](/reference/sharpmush-help/moniker-command/#moniker)

</nav>

