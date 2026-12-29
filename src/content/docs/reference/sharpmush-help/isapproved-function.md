---
title: "isapproved()"
description: "SharpMUSH documentation for isapproved()"
sidebar:
  hidden: true
---

## isapproved()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`isapproved(<object>)`

  Returns 1 if `<object>` is royalty or above, or holds the `approved` role (on itself or through its account), and 0 otherwise. A guest is never approved, whatever else is set on it.

  You may ask only about an object whose roles you may see: yourself, and what you control. Staff may ask about anyone, and an object may ask about whoever its owner may. Otherwise the answer is `#-1 PERMISSION DENIED`. See [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds).

  `approved` is the engine's general "this character has cleared whatever bar this game sets for full participation" role. The engine ships the role and this predicate and deliberately ships no policy for what earns it; a game decides that and assigns the role however it likes, with `@role/assign <player>=approved`.

  Softcode and the server answer this question with the same code, so a game's `+`-verbs cannot drift from the engine's own checks. Games that want a different rule should wrap this in one function attribute and call that everywhere, rather than re-implementing the test.

  Example:
```sharp
think isapproved(me)
1
&FUN`IS`APPROVED #100=isapproved(%0)
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HASROLE()](/reference/sharpmush-help/hasrole-function/#hasrole)
- [@role assigning](/reference/sharpmush-help/role-command/#assigning-roles)
- [roles](/reference/sharpmush-help/roles/#roles)
- [ACTIVITY()](/reference/sharpmush-help/activity-function/#activity)

</nav>

