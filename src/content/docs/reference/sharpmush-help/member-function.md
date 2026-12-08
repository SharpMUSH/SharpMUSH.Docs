---
title: "member()"
description: "SharpMUSH documentation for member()"
sidebar:
  hidden: true
---

## member()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`member(<list>, <word>[, <delimiter>])`

  member() returns the position where `<word>` first occurs in `<list>`. If `<word>` is not present in `<list>`, it returns 0. Elements of `<list>` are `<delimiter>`-separated, or space-separated if no `<delimiter>` is given.

  member() is case-sensitive, and does not perform wildcard matching. If you need to do a wildcard match, use match(). To compare two strings (instead of a word and list elements), consider comp().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [element()](/reference/sharpmush-help/element-function/#element)
- [GRAB()](/reference/sharpmush-help/grab-function/#grab)
- [COMP()](/reference/sharpmush-help/comp-function/#comp)
- [STRMATCH()](/reference/sharpmush-help/strmatch-function/#strmatch)
- [NUMMEMBER()](/reference/sharpmush-help/nummember-function/#nummember)
- [totmember()](/reference/sharpmush-help/totmember-function/#totmember)

</nav>

