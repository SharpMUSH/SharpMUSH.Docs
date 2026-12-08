---
title: "comp()"
description: "SharpMUSH documentation for comp()"
sidebar:
  hidden: true
---

## comp()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`comp(<value1>, <value2>[, <type>])`

  comp() compares two values. It returns 0 if they are the same, -1 if `<value1>` is less than/precedes alphabetically `<value2>`, and 1 otherwise.

  By default the comparison is a case-sensitive lexicographic (string) comparison. By giving the optional `<type>`, the comparison can be specified:

      `<type>`            Comparison<br>
        A               Maybe case-sensitive lexicographic (default)<br>
        I               Always case-insensitive lexicographic<br>
        D               Dbrefs of valid objects<br>
        N               Integers<br>
        F               Floating point numbers

  Whether or not the a sort type is case-sensitive or not depends on the particular MUSH and its environment.

  With the `mux_collation` @config option on, a comparison with no `<type>` orders text as TinyMUX does, by letter first and lower case before upper case: `comp(a,B)` is -1, where it is otherwise 1. See [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRMATCH()](/reference/sharpmush-help/strmatch-function/#strmatch)
- [EQ()](/reference/sharpmush-help/eq-function/#eq)
- [MEMBER()](/reference/sharpmush-help/member-function/#member)

</nav>

