---
title: "trunc()"
description: "SharpMUSH documentation for trunc()"
sidebar:
  hidden: true
---

## trunc()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`trunc(<string>)`

  This function truncates floating point numbers to integers. It can also be used to return the leading numeric prefix of a string. If `<string>` does not start with a number, 0 is returned.

  Examples:
```sharp
say trunc(3.141593)
You say, "3"
say trunc(101Dalmations)
You say, "101"
```

  val() is an alias for trunc().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ROUND()](/reference/sharpmush-help/round-function/#round)
- [BOUND()](/reference/sharpmush-help/bound-function/#bound)
- [LEFT()](/reference/sharpmush-help/left-function/#left)

</nav>

