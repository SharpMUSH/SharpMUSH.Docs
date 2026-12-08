---
title: "@ealias"
description: "SharpMUSH documentation for @ealias"
sidebar:
  hidden: true
---

## @ealias
`@ealias <object>[=<enter alias1>[; ... ; <enter aliasN>]]`<br>
`@lalias <object>[=<leave alias1>[; ... ; <leave aliasN>]]`

These attributes contain lists of "enter aliases" and "leave aliases" for `<object>` - any of the aliases can be used in place of "enter `<object>`" and "leave `<object>`" to enter/leave the object.

These attributes only have meaning for players and things (as rooms/exits cannot be "enter"ed) - the aliases for exits are stored in @alias.

### Example
```sharp
> @ealias Chair=Sit down;sit
> @lalias Chair=Stand up;stand
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [enter](/reference/sharpmush-help/enter/#enter)
- [leave](/reference/sharpmush-help/leave/#leave)
- [go](/reference/sharpmush-help/go/#go)
- [ENTER_OK](/reference/sharpmush-help/enter_ok/#enter_ok)

</nav>

