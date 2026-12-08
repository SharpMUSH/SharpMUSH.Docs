---
title: "fullname()"
description: "SharpMUSH documentation for fullname()"
sidebar:
  hidden: true
---

## fullname()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`fullname(<object>)`

  fullname() returns the full name of object `<object>`. It is identical to name() except that for exits, fullname() returns the complete exit name, including all aliases.

  Example:
```sharp
say fullname(south)
You say, "South;sout;sou;so;s"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NAME()](/reference/sharpmush-help/name-function/#name)
- [ACCNAME()](/reference/sharpmush-help/accname-function/#accname)
- [INAME()](/reference/sharpmush-help/iname-function/#iname)
- [ALIAS()](/reference/sharpmush-help/alias-function/#alias)
- [@name](/reference/sharpmush-help/name-command/#name)
- [FULLALIAS()](/reference/sharpmush-help/alias-function/#alias)

</nav>

