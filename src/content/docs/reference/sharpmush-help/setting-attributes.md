---
title: "Setting Attributes"
description: "SharpMUSH documentation for Setting Attributes"
sidebar:
  hidden: true
---

## Setting Attributes
  Standard attributes are set using @`<attrib>` `<obj>`=`<value>`<br>
  Nonstandard attributes are set using &`<attrib>` `<obj>`=`<value>`<br>
  Attributes may also be set using `@set` `<obj>`=`<attrib>`:`<value>` or the `attrib_set()` or `set()` functions.

  Attributes are cleared using @`<attrib>` `<obj>` or &`<attrib>` `<obj>`, `attrib_set()`, or with `@wipe` or `wipe()`.

  Note that if the empty_attrs configuration option is set (`@config` empty_attrs to check), there is a difference between clearing an attribute and setting an attribute to a null value:<br>
    `@va` me       <--- wipes out my VA attribute<br>
    `@va` me=      <--- sets my VA attribute to be empty

  Empty attributes retain their flags and atrlock status. Wiped attributes are gone forever.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes)
- [@set](/reference/sharpmush-help/set-command/#set)
- [@wipe](/reference/sharpmush-help/wipe-command/#wipe)
- [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set)
- [SET()](/reference/sharpmush-help/set-function/#set)
- [WIPE()](/reference/sharpmush-help/wipe-function/#wipe)
- [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags)

</nav>

