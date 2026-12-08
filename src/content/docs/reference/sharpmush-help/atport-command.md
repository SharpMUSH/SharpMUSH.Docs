---
title: "@atport"
description: "SharpMUSH documentation for @atport"
sidebar:
  hidden: true
---

## @atport
`@tport <object>[=<message>]`<br>
`@otport <object>[=<message>]`<br>
`@oxtport <object> [=<message>]`<br>
`@atport <object>[=<action list>]`

These attributes contain the message shown to `<object>` when it is teleported, the message shown to others in the room `<object>` is teleported to, the message shown to others in the room `<object>` is teleported from, and the actions to be taken by `<object>` when it disappears, respectively.

In all of these attributes, %0 is the object which teleported `<object>`, and %1 is `<object>`'s old location.

### Example
```sharp
> @tport me=name(%0) has teleported you from [name(%1)] to [name(here)].
> @otport me=appears in a puff of smoke.
> @oxtport me=disappears in a puff of smoke.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@teleport](/reference/sharpmush-help/teleport-command/#teleport)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

