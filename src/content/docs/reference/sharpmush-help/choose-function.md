---
title: "choose()"
description: "SharpMUSH documentation for choose()"
sidebar:
  hidden: true
---

## choose()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`choose(<items>, <weights>[, <delimiter>])`

  Picks one element of `<items>` at random. Each element's chance is its weight over the total of all weights. `<weights>` is a space-separated list of whole numbers, one for each element; a negative weight counts as 0. `<delimiter>` separates `<items>` and defaults to a space.

  If every weight is 0 the result is empty. If the two lists have different lengths the result is `#-1 LISTS MUST BE OF EQUAL SIZE`.

  Examples:
```sharp
think choose(red blue green, 0 1 0)
blue
think choose(red|blue|green, 5 1 0, |)
red
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [PICKRAND()](/reference/sharpmush-help/randword-function/#randword)
- [RAND()](/reference/sharpmush-help/rand-function/#rand)
- [DISTRIBUTE()](/reference/sharpmush-help/distribute-function/#distribute)

</nav>

