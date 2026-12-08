---
title: "hasflag()"
description: "SharpMUSH documentation for hasflag()"
sidebar:
  hidden: true
---

## hasflag()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`hasflag(<object>[/<attrib>], <flag>)`

  With no `<attrib>`, hasflag() returns 1 if `<object>` has the `<flag>` flag set. If `<attrib>` is specified, the attribute is checked for the `<flag>` attribute flag instead. If the flag is not present, 0 is returned.

  hasflag() will accept a full flag name ("Wizard") or a flag letter ("W"). You can check the flags of any object, whether you control them or not.

  Example:
```sharp
think hasflag(me, wizard)
1
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ORFLAGS()](/reference/sharpmush-help/orflags-function/#orflags)
- [ANDFLAGS()](/reference/sharpmush-help/andflags-function/#andflags)
- [FLAGS()](/reference/sharpmush-help/flags-function/#flags)
- [LFLAGS()](/reference/sharpmush-help/lflags-function/#lflags)
- [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags)
- [@flag](/reference/sharpmush-help/flag-command/#flag)
- [HASPOWER()](/reference/sharpmush-help/haspower-function/#haspower)
- [HASTYPE()](/reference/sharpmush-help/hastype-function/#hastype)
- [ATTRLOCK()](/reference/sharpmush-help/atrlock-function/#atrlock)
- [flags](/reference/sharpmush-help/flags/#flags)

</nav>

