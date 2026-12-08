---
title: "sort()"
description: "SharpMUSH documentation for sort()"
sidebar:
  hidden: true
---

## sort()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`sort(<list>[, <sort type>[, <delimiter>[, <osep>]]])`

  This sorts a list of words. If no second argument is given, it will try to detect the type of sort it should do. If all the words are numbers, it will sort them in order of smallest to largest. If all the words are dbrefs, it will sort them in order of smallest to largest. Otherwise, it will perform a lexicographic sort.

  The second argument is a sort type. See [SORTING](/reference/sharpmush-help/sorting/#sorting).

  The optional third argument gives the list's delimiter character. If not present, `<delimiter>` defaults to a space. The optional fourth argument gives a string that will delimit the resulting list; it defaults to `<delimiter>`.

  With the `mux_collation` @config option on, a sort with no sort type orders text as TinyMUX does, by letter first and lower case before upper case: `sort(b A a B)` is `a A b B`, where it is otherwise `A a b B`. See [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SORTBY()](/reference/sharpmush-help/sortby-function/#sortby)
- [SORTKEY()](/reference/sharpmush-help/sortkey-function/#sortkey)
- [SORTING](/reference/sharpmush-help/sorting/#sorting)
- [UNIQUE()](/reference/sharpmush-help/unique-function/#unique)

</nav>

