---
title: "udefault()"
description: "SharpMUSH documentation for udefault()"
sidebar:
  hidden: true
---

## udefault()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`udefault([<object>/]<attribute>, <default case>[, <arg0>[, ... , <arg29>]])`<br>
`uldefault([<object>/]<attribute>, <default case>[, <arg0>[, ... <arg29>]])`

  If the given `<attribute>` on `<object>` (or the caller, if no `<object>` is given) exists, the attribute is evaluated, and the result returned. Up to thirty `<arg>`s can be passed to the attribute, as per ufun().

  If the attribute does not exist, `<default case>` is evaluated and returned instead. The `<default case>` is not evaluated if the attribute exists. An attribute you may not read or evaluate is refused with `#-1 NO PERMISSION TO GET ATTRIBUTE` or `#-1 PERMISSION DENIED`, as ufun() refuses it.

  uldefault() saves the global q-registers (%q0-%q9, %qa-%qz, etc) before evaluation, and restores them afterwards, as per ulocal().

  Examples:
```sharp
&TEST me=center(%0,5,*)
say udefault(Test,-- BOOM --,ACK)
You say, "*ACK*"
&TEST me
say udefault(me/Test,-- BOOM --,ACK)
You say, "-- BOOM --"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [GET()](/reference/sharpmush-help/get-function/#get)
- [EVAL()](/reference/sharpmush-help/eval-function/#eval)
- [u()](/reference/sharpmush-help/u-function/#u)
- [DEFAULT()](/reference/sharpmush-help/default-function/#default)
- [EDEFAULT()](/reference/sharpmush-help/edefault-function/#edefault)
- [ulocal()](/reference/sharpmush-help/ulocal-function/#ulocal)
- [LOCALIZE()](/reference/sharpmush-help/localize-function/#localize)
- [u2default()](/reference/sharpmush-help/u2default-function/#u2default)

</nav>

