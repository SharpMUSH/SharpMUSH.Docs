---
title: "zfind()"
description: "SharpMUSH documentation for zfind()"
sidebar:
  hidden: true
---

## zfind()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`zfind(<zone>[, <osep>])`

  Returns the dbrefs of every object @chzone'd to `<zone>` that you may examine, separated by `<osep>` (a space by default).

  You must be See_All or pass `<zone>`'s @lock/zone. Objects you could not examine are left out rather than erroring, so the result is what you may see and not necessarily the whole zone.

  This is a SharpMUSH function; PennMUSH offers the zone lists through [lsearch()](/reference/sharpmush-help/lsearch-function/#lsearch) and [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ZWHO()](/reference/sharpmush-help/zwho-function/#zwho)
- [ZONE()](/reference/sharpmush-help/zone-function/#zone)
- [@chzone](/reference/sharpmush-help/chzone-command/#chzone)
- [lsearch()](/reference/sharpmush-help/lsearch-function/#lsearch)
- [ZCHILDREN()](/reference/sharpmush-help/zchildren-function/#zchildren)

</nav>

