---
title: "fmod()"
description: "SharpMUSH documentation for fmod()"
sidebar:
  hidden: true
---

## fmod()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`fmod(<number>, <divisor>)`

  Similar to remainder() but may take floating point arguments. The return value is `<number>` - n * `<divisor>`, where n is the quotient of `<number>` / `<divisor>`, rounded towards zero. The result has the same sign as `<number>` and a magnitude less than the magnitude of `<divisor>`.

  Example:
```sharp
think fmod(6.1,2.5)
1.1
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DIV()](/reference/sharpmush-help/div-function/#div)
- [MOD()](/reference/sharpmush-help/mod-function/#mod)
- [LMATH()](/reference/sharpmush-help/lmath-function/#lmath)

</nav>

