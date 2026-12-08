---
title: "@aenter"
description: "SharpMUSH documentation for @aenter"
sidebar:
  hidden: true
---

## @aenter
`@enter <object>[=<message>]`<br>
`@oenter <object>[=<message>]`<br>
`@oxenter <object>[=<message>]`<br>
`@aenter <object>[=<action list>]`

These attributes contain the messages shown to someone who enters `<object>`, the message shown to others inside `<object>` when someone enters it, the message shown to those in `<object>`'s location when someone enters it, and the actions to be taken by `<object>` when someone enters it, respectively.

The old location of the entering object is passed in %0, if `<object>` had permission to see it there.

### Example
```sharp
> @enter Sofa=You sit on the comfy sofa.
> @oenter Sofa=sits with you on the sofa.
> @oxenter Sofa=sits down on the sofa. It looks comfy.
> @aenter Sofa=@pemit/silent owner(me)=%n sat down on [name(me)]!
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [enter](/reference/sharpmush-help/enter/#enter)
- [@ealias](/reference/sharpmush-help/ealias-command/#ealias)
- [leave](/reference/sharpmush-help/leave/#leave)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

