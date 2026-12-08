---
title: "filter()"
description: "SharpMUSH documentation for filter()"
sidebar:
  hidden: true
---

## filter()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`filter([<obj>/]<attr>, <list>[, <delimiter>[, <osep>[, ..., <argN>]]])`<br>
`filterbool([<obj>]/<attr>, <list>[, <delimiter>[, <osep>[, ..., <argN>]]])`

  These functions returns the elements of `<list>` for which a user-defined function evaluates to "1" (for filter()), or to a boolean true value (for filterbool()). That function is specified by the first argument (just as with the ufun() function), and the element of the list being tested is passed to that user-defined function as %0. Up to 31 further `<arg>`s can be specified, and will be available in the function as v(1) to v(31).

  `<delimiter>` defaults to a space, and `<osep>` defaults to `<delimiter>`. An empty `<osep>` puts nothing between the elements, unless `<arg>`s follow it, when it is `<delimiter>`, as on RhostMUSH.

  filter(`<obj>`/`<attr>`, `<list>`) is roughly equivalent to squish(iter(`<list>`, switch(ufun(`<obj>`/`<attr>`, %i0),1,%i0,))) though the filter() version is much more efficient.

  Example:
```sharp
&IS_ODD test=mod(%0,2)
say filter(test/is_odd, 1 2 3 4 5 6)
You say, "1 3 5"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [anonymous attributes](/reference/sharpmush-help/anonymous-attributes/#anonymous-attributes)
- [FIRSTOF()](/reference/sharpmush-help/firstof-function/#firstof)
- [ALLOF()](/reference/sharpmush-help/allof-function/#allof)
- [LOCKFILTER()](/reference/sharpmush-help/lockfilter-function/#lockfilter)
- [FILTERQ()](/reference/sharpmush-help/filterq-function/#filterq)
- [E()](/reference/sharpmush-help/e-function/#e)
- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)

</nav>

