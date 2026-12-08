---
title: "rand()"
description: "SharpMUSH documentation for rand()"
sidebar:
  hidden: true
---

## rand()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`rand()`<br>
`rand(<num>)`<br>
`rand(<min>, <max>)`

  Return a random number.

  The first form returns a floating-point number in the range 0 <= n < 1.

  The second form returns an integer between 0 and `<num>`-1, inclusive (or between 0 and `<num>`+1, for negative `<num>`s).

  The third returns an integer between `<min>` and `<max>`, inclusive.

  If called with an invalid argument, rand() returns an error message<br>
  beginning with #-1.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [RANDWORD()](/reference/sharpmush-help/randword-function/#randword)
- [LRAND()](/reference/sharpmush-help/lrand-function/#lrand)
- [PICKRAND()](/reference/sharpmush-help/randword-function/#randword)
- [RANDEXTRACT()](/reference/sharpmush-help/randextract-function/#randextract)

</nav>

