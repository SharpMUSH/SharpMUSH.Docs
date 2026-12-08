---
title: "round()"
description: "SharpMUSH documentation for round()"
sidebar:
  hidden: true
---

## round()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`round(<number>, <places>[, <pad>])`<br>
`floor(<number>)`<br>
`ceil(<number>)`

  round() rounds `<number>` to `<places>` decimal places. `<places>` must be between 0 and config(float_precision). If the optional `<pad>` argument is true, the result will be padded with 0s if it would otherwise have fewer than `<places>` digits after the decimal point.

  floor() rounds `<number>` down, and ceil() rounds `<number>` up, to 0 decimal places.

  Examples:
```sharp
think round(3.14159, 2)
3.14
think round(3.5, 3, 1)
3.500
think ceil(3.14159)
4
think floor(3.14159)
3
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [BOUND()](/reference/sharpmush-help/bound-function/#bound)
- [TRUNC()](/reference/sharpmush-help/trunc-function/#trunc)

</nav>

