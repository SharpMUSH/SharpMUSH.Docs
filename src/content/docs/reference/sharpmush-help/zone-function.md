---
title: "zone()"
description: "SharpMUSH documentation for zone()"
sidebar:
  hidden: true
---

## zone()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`zone(<object>[, <new zone>])`

  Returns `<object>`'s zone, or #-1 if it has no zone. You must be able to examine the object; if you can't, zone() returns #-1.

  If a `<new zone>` is given, zone() attempts to change the zone of `<object>` to `<new zone>` first - see help @chzone for details.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@chzone](/reference/sharpmush-help/chzone-command/#chzone)
- [ZFUN()](/reference/sharpmush-help/zfun-function/#zfun)
- [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho)
- [zemit()](/reference/sharpmush-help/zemit-function/#zemit)
- [ZONES](/reference/sharpmush-help/zones/#zones)
- [LZONE()](/reference/sharpmush-help/lzone-function/#lzone)

</nav>

