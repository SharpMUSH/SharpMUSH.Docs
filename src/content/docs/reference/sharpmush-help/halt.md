---
title: "HALT"
description: "SharpMUSH documentation for HALT"
sidebar:
  hidden: true
---

## HALT

**Flag: HALT (all types)**

A HALT object runs no softcode. Nothing it queues runs, its `$`-commands and `^`-patterns do not fire, `@restart` skips its `@startup`, and `u()` on its attributes returns their text unevaluated.

A HALT player can still type commands; only their queued work is stopped.

`@halt <object>` with no new actions sets HALT, and so does `@chown` without /preserve. Clear it with `@set <object>=!HALT`; `@restart` does not clear it.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@halt](/reference/sharpmush-help/halt-command/#halt)
- [@restart](/reference/sharpmush-help/restart-command/#restart)
- [@chown](/reference/sharpmush-help/chown-command/#chown)
- [LOOPING](/reference/sharpmush-help/looping/#looping)

</nav>

