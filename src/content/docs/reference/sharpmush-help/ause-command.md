---
title: "@ause"
description: "SharpMUSH documentation for @ause"
sidebar:
  hidden: true
---

## @ause
`@use <object>[=<message>]`<br>
`@ouse <object>[=<message>]`<br>
`@ause <object>[=<action list>]`

These attributes contain the message shown to someone who successfully uses `<object>`, the message shown to others when someone uses `<object>`, and the actions to be taken by `<object>` when it is used, respectively.

Note that, if `<object>` has a CHARGES attribute set and it does not contain a number greater than 0, the RUNOUT attribute is triggered instead of the AUSE attribute. See [@charges](/reference/sharpmush-help/charges-command/#charges) for more information.

### Example
```sharp
> @use Jack-In-The-Box=You wind the handle.
> @ouse Jack-In-The-Box=winds the handle.
> @ause Jack-In-The-Box=@wait 3=POSE pops up with a bang!
> use Jack-In-The-Box
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [use](/reference/sharpmush-help/use/#use)
- [@charges](/reference/sharpmush-help/charges-command/#charges)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

