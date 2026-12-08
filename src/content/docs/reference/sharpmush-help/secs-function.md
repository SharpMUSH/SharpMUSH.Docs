---
title: "secs()"
description: "SharpMUSH documentation for secs()"
sidebar:
  hidden: true
---

## secs()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`secs([<precision>])`<br>
`secs(<zone>[, <digits>])`

  This function returns the number of elapsed seconds since midnight, January 1, 1970 UTC. UTC is the base time zone, formerly GMT. This is a good way of synchronizing things that must run at a certain time.

  The second form is TinyMUX's. `<zone>` is `utc`, the same count, or `local`, which adds the server's offset from UTC so that convsecs(..., utc) shows the server's local time. `<digits>`, 0 to 7, is how many decimal places to show; the clock is read to the millisecond, so places past the third are 0. Without `<digits>` the count is in whole seconds.

  Examples:
```sharp
think secs()
1761609600
think secs(utc, 3)
1761609600.125
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CONVSECS()](/reference/sharpmush-help/convsecs-function/#convsecs)
- [time()](/reference/sharpmush-help/time-function/#time)
- [CSECS()](/reference/sharpmush-help/ctime-function/#ctime)
- [MSECS()](/reference/sharpmush-help/mtime-function/#mtime)

</nav>

