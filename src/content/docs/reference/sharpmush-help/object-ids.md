---
title: "Object IDs"
description: "SharpMUSH documentation for Object IDs"
sidebar:
  hidden: true
---

## Object IDs
  When an object is destroyed, its dbref number can later be given to a newly created object (for example by a creator with the Pick_DBRefs `@power`). This can cause problems in code, particularly in database code which stores members of a group, as code which was meant to refer to the old object ends up referring to the new one by mistake.

  To avoid this problem, you can use the "object id", or objid, instead of the dbref. An object id consists of the object's dbref, a colon, and then the object's creation time. Objids can be used anywhere dbrefs can and, because the creation time is different each time the dbref is reused, the objid is totally unique to each object.

  The `objid()` function returns the object id of an object, and the %: substitution evaluates to the objid of the enactor.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [OBJID()](/reference/sharpmush-help/objid-function/#objid)
- [@LOCK-SIMPLE](/reference/sharpmush-help/lock-simple-command/#lock-simple)
- [database](/reference/sharpmush-help/database/#database)
- [ISDBREF()](/reference/sharpmush-help/isdbref-function/#isdbref)

</nav>

