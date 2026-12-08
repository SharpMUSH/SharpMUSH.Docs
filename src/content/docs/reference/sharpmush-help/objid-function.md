---
title: "objid()"
description: "SharpMUSH documentation for objid()"
sidebar:
  hidden: true
---

## objid()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`objid(<object>)`

  This function returns the object id of `<object>`, a value which uniquely identifies it for the life of the MUSH. The object id is the object's dbref, a colon character, and the object's creation time, in milliseconds since the epoch, equivalent to `[num(<object>)]:[csecs(<object>,ms)]` (PennMUSH stores seconds, so its objids end in `[csecs(<object>)]` instead; see help COMPATIBILITY IDENTITY)

  The object id can be used nearly anywhere the dbref can, and ensures that if an object's dbref is recycled, the new object won't be mistaken for the old object.

  The substitution %: returns the object id of the enactor.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NUM()](/reference/sharpmush-help/num-function/#num)
- [CTIME()](/reference/sharpmush-help/ctime-function/#ctime)
- [%#](/reference/sharpmush-help/enactor/#enactor)
- [OBJIDS](/reference/sharpmush-help/object-ids/#object-ids)

</nav>

