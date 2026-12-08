---
title: "lpad()"
description: "SharpMUSH documentation for lpad()"
sidebar:
  hidden: true
---

## lpad()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lpad(<string>, <width>[, <fill>])`

  Puts `<string>` at the left of a field `<width>` characters wide, as TinyMUX's lpad() does. The `<fill>` pattern, a space by default, repeats across the whole field from its first character, so the fill after `<string>` carries on from where the pattern is at that column rather than starting again as ljust() does. A `<string>` wider than the field is returned whole, whatever `mux_justify` says.

  Examples:
```sharp
think -[lpad(foo,6)]-
-foo   -
think lpad(foo,12,=+)
foo+=+=+=+=+
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LJUST()](/reference/sharpmush-help/ljust-function/#ljust)
- [RPAD()](/reference/sharpmush-help/rpad-function/#rpad)
- [CPAD()](/reference/sharpmush-help/cpad-function/#cpad)

</nav>

