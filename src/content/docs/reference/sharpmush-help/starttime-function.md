---
title: "starttime()"
description: "SharpMUSH documentation for starttime()"
sidebar:
  hidden: true
---

## starttime()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`starttime()`<br>
`restarttime()`<br>
`restartsecs()`

  starttime() returns the time the MUSH was last started, and restarttime() returns the time it was last restarted, including @shutdown/reboots. The times are in the same format as time(). restartsecs() returns the restart time in seconds since 1970, as secs() does; it comes from TinyMUX.

  Example:
```sharp
> say starttime()%r[restarttime()]
You say, "Sat Dec  7 00:09:13 1991
Sat Dec  7 00:09:13 1991"
> @shutdown/reboot
> say starttime()%r[restarttime()]
You say, "Sat Dec  7 00:09:13 1991
Tue Sep 22 13:54:04 2015"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CONVTIME()](/reference/sharpmush-help/convtime-function/#convtime)
- [RESTARTS()](/reference/sharpmush-help/restarts-function/#restarts)

</nav>

