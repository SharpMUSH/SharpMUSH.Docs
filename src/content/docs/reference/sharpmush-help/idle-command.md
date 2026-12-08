---
title: "@idle"
description: "SharpMUSH documentation for @idle"
sidebar:
  hidden: true
---

## @idle
`@idle <player>[=<message>]`

This message is sent in return to every page which reaches you, if it evaluates non-null. It is useful if you are idle for long periods of time and wish to tell people where you are, or if you are in a meeting and cannot quickly return pages.

### Example
```sharp
> @idle me=switch(idle(me),>120,I'm idle. Use @mail)
```

Players paging me will only see the "I'm idle" message if I've been idle for over 2 minutes (120 seconds).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@away](/reference/sharpmush-help/away-command/#away)
- [@haven](/reference/sharpmush-help/haven-command/#haven)
- [IDLE](/reference/sharpmush-help/idle/#idle)

</nav>

