---
title: "@config player lock"
description: "SharpMUSH documentation for @config player lock"
sidebar:
  hidden: true
---

## @config player lock
The basic lock a newly created player gets. It belongs to the flags category.

- `player_basic_lock=<key>`: A lock written as `@lock` takes it, with `me` meaning the new player. Default: `=me`, so only the player passes it and nobody else can pick them up with `get`. Empty sets no lock. A key that is not a lock is refused.

The lock is set as if the player had typed `@lock me=<key>`, so they can change or remove it. If a name in the key finds nothing, the player is locked to themselves instead. It does not stop `@tel`: a player is moved by whoever controls them, or owns the room they are in unless they are HEAVY. Players brought in by a database import keep the locks they had.

Example:
```
> @config/set player_basic_lock=
> @config/set player_basic_lock==me
```
Output: The first creates new players with no basic lock; the second puts the default back.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@config flags](/reference/sharpmush-help/config-flags-command/#config-flags)
- [@lock](/reference/sharpmush-help/locking/#locking)
- [HEAVY](/reference/sharpmush-help/heavy/#heavy)

</nav>

