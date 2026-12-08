---
title: "filterq()"
description: "SharpMUSH documentation for filterq()"
sidebar:
  hidden: true
---

## filterq()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`filterq(<register>, [<object>/]<attribute>, <list>[, <delimiter>[, <osep>[, <arg1>[, ... , <argN>]]]])`

  filterq() is filter() with reject-capture: it returns the elements of `<list>` for which `<attribute>` evaluates to exactly 1, osep-joined, and ALSO sets the q-register `<register>` to the elements that were filtered OUT (osep-joined; an empty string when nothing was rejected).

  The register is the FIRST argument, following the setq()/setr() convention, because filter()'s positions after `<osep>` already carry extra predicate arguments (available to each evaluation as %1, %2, ...) for PennMUSH compatibility. filterq() keeps those extra arguments, shifted one position to the right.

  Example:
```sharp
> &ISNUM me=isnum(%0)
> think Kept: [filterq(bad, ISNUM, 12 apples 7 pears)] / Dropped: %q<bad>
Kept: 12 7 / Dropped: apples pears
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FILTER()](/reference/sharpmush-help/filter-function/#filter)
- [E()](/reference/sharpmush-help/e-function/#e)
- [setq()](/reference/sharpmush-help/setq-function/#setq)
- [FILTERBOOL()](/reference/sharpmush-help/filter-function/#filter)
- [SOME()](/reference/sharpmush-help/e-function/#e)

</nav>

