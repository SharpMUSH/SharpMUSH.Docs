---
title: "ctime()"
description: "SharpMUSH documentation for ctime()"
sidebar:
  hidden: true
---

## ctime()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`ctime(<object>[, <utc>])`<br>
`csecs(<object>[, <precision>])`

  ctime() returns the date and time that `<object>` was created. The time returned is in the server's local timezone, unless `<utc>` is true, in which case the time is in the UTC timezone.

  csecs() returns the time as the number of seconds since the epoch. Anyone can get the creation time of any object in the game.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MTIME()](/reference/sharpmush-help/mtime-function/#mtime)
- [time()](/reference/sharpmush-help/time-function/#time)
- [SECS()](/reference/sharpmush-help/secs-function/#secs)
- [OBJID()](/reference/sharpmush-help/objid-function/#objid)

</nav>

