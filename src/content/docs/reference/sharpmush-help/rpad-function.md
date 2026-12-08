---
title: "rpad()"
description: "SharpMUSH documentation for rpad()"
sidebar:
  hidden: true
---

## rpad()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`rpad(<string>, <width>[, <fill>])`

  Puts `<string>` at the right of a field `<width>` characters wide, as TinyMUX's rpad() does. The `<fill>` pattern, a space by default, repeats from the first character of the field. A `<string>` wider than the field is returned whole, whatever `mux_justify` says.

  Examples:
```sharp
think -[rpad(foo,6)]-
-   foo-
think =[rpad(bar,5,.)]=
=..bar=
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [RJUST()](/reference/sharpmush-help/rjust-function/#rjust)
- [LPAD()](/reference/sharpmush-help/lpad-function/#lpad)
- [CPAD()](/reference/sharpmush-help/cpad-function/#cpad)

</nav>

