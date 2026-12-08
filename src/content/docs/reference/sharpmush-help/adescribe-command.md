---
title: "@adescribe"
description: "SharpMUSH documentation for @adescribe"
sidebar:
  hidden: true
---

## @adescribe
`@odescribe <object>[=<message>]`<br>
`@adescribe <object>[=<action list>]`

These attributes contain the message shown to others in the enactor's location when he looks at `<object>`, and the actions to be taken by `<object>` when someone looks at it. (See [@describe](/reference/sharpmush-help/describe-command/#describe) for the attribute shown to the enactor when he looks at `<object>`.) When the enactor is inside `<object>`, the @oidescribe and @aidescribe attributes will be used instead, if set. Please note that using these attributes to show long messages is often found annoying.

### Examples
```sharp
> @odescribe Walker=glances at Walker and sniggers.
> @adescribe me=think %n just looked at you.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [look](/reference/sharpmush-help/look/#look)
- [@describe](/reference/sharpmush-help/describe-command/#describe)
- [@idescribe](/reference/sharpmush-help/idescribe-command/#idescribe)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)

</nav>

