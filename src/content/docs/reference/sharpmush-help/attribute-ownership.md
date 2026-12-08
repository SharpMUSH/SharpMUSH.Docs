---
title: "Attribute Ownership"
description: "SharpMUSH documentation for Attribute Ownership"
sidebar:
  hidden: true
---

## Attribute Ownership
  The latest person to set an attribute on an object is the owner of that attribute. If you lock an attribute, using the `@atrlock` command, only the person who owns the attribute will be able to alter the attribute. This allows you to create standard commands on objects and then `@chown` them to others without letting them alter them.

  Attribute ownership is NOT changed when the object itself is `@chown`'ed. To change attribute ownership, you must use the `@atrchown` command.

  You must control an object in order to set attributes on it.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@atrlock](/reference/sharpmush-help/atrlock-command/#atrlock)
- [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [OWNER()](/reference/sharpmush-help/owner-function/#owner)
- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes)

</nav>

