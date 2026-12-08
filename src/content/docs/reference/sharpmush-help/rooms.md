---
title: "Rooms"
description: "SharpMUSH documentation for Rooms"
sidebar:
  hidden: true
---

## Rooms
  Rooms are outermost-containers: they cannot be moved. They are created with `@dig`. Rooms can contain exits. They are checked for `$-commands` and ^-listens. Rooms do not have aliases.

  `@linking` a room creates a drop-to. Rooms have no location; `loc()` on a room returns its drop-to (as does `home()`).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TYPES OF OBJECTS](/reference/sharpmush-help/types-of-objects/#types-of-objects)
- [TYPE()](/reference/sharpmush-help/type-function/#type)
- [HASTYPE()](/reference/sharpmush-help/hastype-function/#hastype)
- [@dig](/reference/sharpmush-help/dig-command/#dig)
- [DROP-TOS](/reference/sharpmush-help/drop-tos/#drop-tos)

</nav>

