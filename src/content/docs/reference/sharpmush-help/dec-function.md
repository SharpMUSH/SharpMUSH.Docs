---
title: "dec()"
description: "SharpMUSH documentation for dec()"
sidebar:
  hidden: true
---

## dec()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`dec(<integer>)`<br>
`dec(<string-ending-in-integer>)`

  dec() returns the given `<integer>` minus 1. If given a string that ends in an integer, it decrements only the final integer portion. That is:

```sharp
    > think dec(3)
    2
```
```sharp
    > think dec(hi3)
    hi2
```
```sharp
    > think dec(1.3.3)
    1.3.2
```
```sharp
    > think dec(1.3)
    1.2
```

  Note especially the last example, which will trip you up if you use floating point numbers with dec() and expect it to work like sub().

  If the null_eq_zero @config option is on, using dec() on a string which does not end in an integer will return `<string>`-1. When null_eq_zero is turned off, it will return an error.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [INC()](/reference/sharpmush-help/inc-function/#inc)
- [SUB()](/reference/sharpmush-help/sub-function/#sub)

</nav>

