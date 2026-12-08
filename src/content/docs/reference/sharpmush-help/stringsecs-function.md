---
title: "stringsecs()"
description: "SharpMUSH documentation for stringsecs()"
sidebar:
  hidden: true
---

## stringsecs()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`stringsecs(<timestring>[, <precision>])`

  The stringsecs() function takes a string of the form produced by timestring() or etime() and converts it back into seconds.

  Examples:
```sharp
say stringsecs(5m 1s)
You say, "301"
```

    > say stringsecs(3y 2m 7d 5h 23m)<br>
    You say, "95232300"


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TIMESTRING()](/reference/sharpmush-help/timestring-function/#timestring)
- [etimefmt()](/reference/sharpmush-help/etimefmt-function/#etimefmt)
- [CONVTIME()](/reference/sharpmush-help/convtime-function/#convtime)
- [ETIME()](/reference/sharpmush-help/etime-function/#etime)

</nav>

