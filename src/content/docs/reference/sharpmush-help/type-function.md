---
title: "type()"
description: "SharpMUSH documentation for type()"
sidebar:
  hidden: true
---

## type()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`type(<object>)`

  This function returns the type of an object - one of PLAYER, THING, EXIT or ROOM - or #-1 if the object can't be found.

  Examples:
```sharp
@create Test
think type(Test)
THING
think type(me)
PLAYER
think type(here)
ROOM
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HASTYPE()](/reference/sharpmush-help/hastype-function/#hastype)
- [TYPES OF OBJECTS](/reference/sharpmush-help/types-of-objects/#types-of-objects)
- [KEEPTYPE()](/reference/sharpmush-help/keeptype-function/#keeptype-and-remtype)

</nav>

