---
title: "timestring()"
description: "SharpMUSH documentation for timestring()"
sidebar:
  hidden: true
---

## timestring()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`timestring(<seconds>[, <pad flag>[, <precision>]])`

  The timestring function takes a number of seconds as input and returns the amount of time formatted into days, hours, minutes, and seconds. If `<pad flag>` is 1, all time periods will be used even if the number of seconds is less than a day, hour, or minute. If `<pad flag>` is 2, all numbers will be 2 digits long.

  Examples:
```sharp
say timestring(301)
You say, " 5m  1s"
say timestring(301,1)
You say, "0d  0h  5m  1s"
say timestring(301,2)
You say, "00d 00h 05m 01s"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRINGSECS()](/reference/sharpmush-help/stringsecs-function/#stringsecs)
- [CONVSECS()](/reference/sharpmush-help/convsecs-function/#convsecs)
- [ETIME()](/reference/sharpmush-help/etime-function/#etime)
- [etimefmt()](/reference/sharpmush-help/etimefmt-function/#etimefmt)
- [EXPTIME()](/reference/sharpmush-help/exptime-function/#exptime)
- [time()](/reference/sharpmush-help/time-function/#time)

</nav>

