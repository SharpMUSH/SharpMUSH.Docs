---
title: "owner()"
description: "SharpMUSH documentation for owner()"
sidebar:
  hidden: true
---

## owner()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`owner(<object>[/<attribute>][, <new owner>[, preserve]])`

  Given just an object, it returns the owner of the object. Given an object/attribute pair, it returns the owner of that attribute, or #-1 if the attribute is missing or you cannot read it.

  Given a `<new owner>`, owner() changes the owner as @chown does, or as @atrchown does for an object/attribute pair, and returns 1 if it changed and 0 if it did not. `preserve` is @chown/preserve. Changing ownership needs function side effects and permission to use @chown.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKOWNER()](/reference/sharpmush-help/lockowner-function/#lockowner)
- [@chown](/reference/sharpmush-help/chown-command/#chown)
- [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [@attrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [ATTRIB-OWNERSHIP](/reference/sharpmush-help/attribute-ownership/#attribute-ownership)

</nav>

