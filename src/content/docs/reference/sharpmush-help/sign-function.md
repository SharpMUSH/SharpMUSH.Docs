---
title: "sign()"
description: "SharpMUSH documentation for sign()"
sidebar:
  hidden: true
---

## sign()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`sign(<number>)`

  Essentially returns the sign of a number -- 0 if the number is 0, 1 if the number is positive, and -1 if the number is negative. This is equivalent to bound(`<number>`, -1, 1).

  Example:
```sharp
say sign(-4)
You say, "-1"
```

    > say sign(2)<br>
    You say, "1"

    > say sign(0)<br>
    You say, "0"


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ABS()](/reference/sharpmush-help/abs-function/#abs)
- [BOUND()](/reference/sharpmush-help/bound-function/#bound)

</nav>

