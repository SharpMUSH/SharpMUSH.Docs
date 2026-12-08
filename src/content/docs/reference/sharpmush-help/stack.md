---
title: "Stack"
description: "SharpMUSH documentation for Stack"
sidebar:
  hidden: true
---

## Stack
  For those unfamiliar with the term stack, it refers to a programming data structure that follows a LIFO (Last-In-First-Out) principle. The stack in MUSH holds the REGISTERS. The first ten registers can be accessed via the %0-%9 %-substitutions and v(0)-v(29), while all 30 registers can be accessed via the `r()` function (r(0, args) up to v(29,args)).

  When using regexp `$-commands` with named subpatterns, the named arguments can be accessed via r(`<name>`, args).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [registers](/reference/sharpmush-help/registers/#registers)
- [R()](/reference/sharpmush-help/r-function/#r)
- [V()](/reference/sharpmush-help/v-function/#v)

</nav>

