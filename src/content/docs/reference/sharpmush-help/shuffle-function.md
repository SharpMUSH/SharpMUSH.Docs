---
title: "shuffle()"
description: "SharpMUSH documentation for shuffle()"
sidebar:
  hidden: true
---

## shuffle()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`shuffle(<list>[, <delimiter>[, <osep>]])`

  This function shuffles the order of the items of a list, returning a random permutation of its elements.

  `<delimiter>` defaults to a space, and `<osep>` defaults to `<delimiter>`.

  Example:
```sharp
say shuffle(foo bar baz gleep)
You say, "baz foo gleep bar"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SCRAMBLE()](/reference/sharpmush-help/scramble-function/#scramble)
- [RANDWORD()](/reference/sharpmush-help/randword-function/#randword)
- [RANDPOS()](/reference/sharpmush-help/randpos-function/#randpos)

</nav>

