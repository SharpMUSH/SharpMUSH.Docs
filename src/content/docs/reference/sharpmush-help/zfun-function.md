---
title: "zfun()"
description: "SharpMUSH documentation for zfun()"
sidebar:
  hidden: true
---

## zfun()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`zfun(<attribute>[, <arg0>[, <arg1>[, ... , <arg29>]]])`<br>
`zfun(<zone>/<attribute>[, <arg0>[, <arg1>[, ... , <arg29>]]])`

  This function evaluates an attribute on the caller's Zone object. It is essentially identical to

`ufun(zone(me)/<attribute>[, <arg0>[, ... , <arg29>]])`

  An object in several zones can name the one: `<zone>/<attribute>` is that zone's attribute, and a zone the caller is not in gives `#-1 INVALID ZONE`. See [ZFUN2()](/reference/sharpmush-help/zfun2local-function/#zfun2local) for the rest of the family.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [u()](/reference/sharpmush-help/u-function/#u)
- [GET()](/reference/sharpmush-help/get-function/#get)
- [ZONE()](/reference/sharpmush-help/zone-function/#zone)
- [ZEMIT()](/reference/sharpmush-help/zemit-function/#zemit)
- [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho)
- [ZFUN2()](/reference/sharpmush-help/zfun2local-function/#zfun2local)
- [zones](/reference/sharpmush-help/zones/#zones)
- [NSZEMIT()](/reference/sharpmush-help/zemit-function/#zemit)
- [pfun()](/reference/sharpmush-help/pfun-function/#pfun)
- [ZMWHO()](/reference/sharpmush-help/zwho-function/#zwho)

</nav>

