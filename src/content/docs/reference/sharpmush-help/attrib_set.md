---
title: "ATTRIB_SET"
description: "SharpMUSH documentation for ATTRIB_SET"
sidebar:
  hidden: true
---

## ATTRIB_SET

<p class="help-since">Since SharpMUSH 0.9.0</p>

`&<attr> <object>[=<value>]`<br>
`@_<attr> <object>[=<value>]`<br>
`ATTRIB_SET/<attr> <object>=<value>`

The `&<attr>` and `@_<attr>` commands can be used to set or clear an attribute from an object. When entered directly from a client, they do not evaluate the `<value>`.

ATTRIB_SET is the internal command which powers &attr and @_attr setting; it cannot be used directly, but can be restricted or @hook'd to change the behaviour of &attr/@_attr-setting.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@set](/reference/sharpmush-help/set-command/#set)
- [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set)

</nav>

