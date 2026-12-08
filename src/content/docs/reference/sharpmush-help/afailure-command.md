---
title: "@afailure"
description: "SharpMUSH documentation for @afailure"
sidebar:
  hidden: true
---

## @afailure
`@failure <object>[=<message>]`<br>
`@ofailure <object>[=<message>]`<br>
`@afailure <object>[=<action list>]`

@failure contains the message shown to someone who fails to pass `<object>`'s Basic @lock. @ofailure contains the message shown to others, and @afailure contains the actions to be taken by `<object>`.

For players and things, this means failure to get/take. For exits, it means failure to go through the exit. For rooms the lock is checked when objects "look" inside the room, though failure to pass the lock does not prevent the object from looking.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [get](/reference/sharpmush-help/get/#get)
- [go](/reference/sharpmush-help/go/#go)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)
- [@asuccess](/reference/sharpmush-help/asuccess-command/#asuccess)

</nav>

