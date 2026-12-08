---
title: "Non-standard Attributes"
description: "SharpMUSH documentation for Non-standard Attributes"
sidebar:
  hidden: true
---

## Non-standard Attributes
  While there are many standard attributes in MUSH, objects can also have an enormous number of attributes, with any name you wish to use. The attributes VA-VZ, WA-WZ and XA-XZ are standard attributes anyone can use. It is strongly recommended that you use non-standard attributes and meaningful names in order to make maintaining your MUSHCode easier.

  To set a non-standard attribute, you can use these formats:<br>
      &`<attribute name>` `<obj>`=`<value>`  OR<br>
      `@_`<attribute_name> `<obj>`=`<value>` OR<br>
      `@set` `<obj>`=`<attribute_name>`:`<value>`

  You can get the value of attributes using the functions `v()`, `get()`, and `xget()`. You can evaluate attributes using `u()`, `eval()`, and `get_eval()`. All attributes can be used in attribute locks and can be 'owned' independent of object ownership.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [ATTRIB-OWNERSHIP](/reference/sharpmush-help/attribute-ownership/#attribute-ownership)
- [Attribute functions](/reference/sharpmush-help/attribute-functions/#attribute-functions)
- [attribute trees](/reference/sharpmush-help/attribute-trees/#attribute-trees)
- [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags)

</nav>

