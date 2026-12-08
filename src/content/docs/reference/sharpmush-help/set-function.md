---
title: "set()"
description: "SharpMUSH documentation for set()"
sidebar:
  hidden: true
---

## set()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`set(<object>[/<attribute pattern>], <flag>)`<br>
`set(<object>, <attribute>:<value>)`

  This function is equivalent to @set, and can be used to toggle flags and set attributes. The two arguments to the function are the same as the arguments that would appear on either side of the '=' in @set, so ``set(me/CMD`*,no_inherit)`` changes every matching attribute. This function returns nothing.

  The attribute-setting ability of set() is deprecated. You should use attrib_set() instead; it's easier to read, and allows you to clear attributes, too.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set)
- [@set](/reference/sharpmush-help/set-command/#set)
- [WIPE()](/reference/sharpmush-help/wipe-function/#wipe)

</nav>

