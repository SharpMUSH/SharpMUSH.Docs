---
title: "inc()"
description: "SharpMUSH documentation for inc()"
sidebar:
  hidden: true
---

## inc()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`inc(<integer>)`<br>
`inc(<string-ending-in-integer>)`

  inc() returns the integer plus 1. If given a string that ends in an integer, it increments only the final integer portion. That is:

  Examples:
```sharp
think inc(3)
4
```

    > think inc(hi3)<br>
    hi4

    > think inc(1.3.3)<br>
    1.3.4

  Note especially the last example, which will trip you up if you use floating point numbers with inc() and expect it to work like add().

  If the null_eq_zero @config option is on, using inc() on a string which does not end in an integer will return `<string>`1. When null_eq_zero is turned off, it will return an error.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DEC()](/reference/sharpmush-help/dec-function/#dec)
- [ADD()](/reference/sharpmush-help/add-function/#add)
- [SUB()](/reference/sharpmush-help/sub-function/#sub)

</nav>

