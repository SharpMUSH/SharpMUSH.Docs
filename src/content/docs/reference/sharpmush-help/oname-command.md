---
title: "@oname"
description: "SharpMUSH documentation for @oname"
sidebar:
  hidden: true
---

## @oname
`@oname <object>[=<message>]`<br>
`@aname <object>[=<action list>]`

Whenever `<object>`'s name is changed (via @name), others in the same location will see the contents of `<object>`'s ONAME attribute, prepended with `<object>`'s new name. At the same time, `<object>`'s ANAME attribute will be triggered. Both attributes receive the old name as %0, and the new name as %1.

### Example
```sharp
> @oname me=has regenerated from %0!
> @aname me=think >> Renamed from %0 to %1 at [time()] by %n(%#).
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@name](/reference/sharpmush-help/name-command/#name)
- [NAME()](/reference/sharpmush-help/name-function/#name)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

