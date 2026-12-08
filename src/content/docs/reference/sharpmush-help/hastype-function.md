---
title: "hastype()"
description: "SharpMUSH documentation for hastype()"
sidebar:
  hidden: true
---

## hastype()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`hastype(<object>, <type list>)`

  Returns 1 if `<object>` belongs to one of the types given in `<type list>`, and 0 otherwise. Valid types are PLAYER, THING, ROOM, EXIT and GARBAGE. GARBAGE matches a `#<number>` that is free (see [garbage](/reference/sharpmush-help/garbage/#garbage)).

  Example:
```sharp
@create Test Object
think hastype(test object, PLAYER EXIT)
0
think hastype(test object, PLAYER THING)
1
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TYPES OF OBJECTS](/reference/sharpmush-help/types-of-objects/#types-of-objects)
- [TYPE()](/reference/sharpmush-help/type-function/#type)

</nav>

