---
title: "strmatch()"
description: "SharpMUSH documentation for strmatch()"
sidebar:
  hidden: true
---

## strmatch()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strmatch(<string>, <pattern>[, <register list>])`

  This function matches `<pattern>` against the entire `<string>`. It returns 1 if it matches and 0 if it doesn't. It is not case-sensitive, and `<pattern>` may contain wildcards.

  If `<register list>` is given, there is a side-effect: Wildcards and patterns are stored in q-registers, in the order they are given. `<register list>` is a space-separated list of register names.

  Examples:
```sharp
say strmatch(Foo bar baz, *Baz)
You say, "1"
```

    > say strmatch(Foo bar baz,*Foo)<br>
    You say, "0"

    > say strmatch(Foo bar baz,*o*a*)<br>
    You say, "1"

    > say strmatch(foo:bar,*:*,0 1)/%q0/%q1<br>
    You say, "1/foo/bar"

    > say strmatch(foo:bar=baz,*:*=*,L1 L2 right)/%q`<L1>`/%q`<L2>`/%q`<right>`<br>
    You say, "1/foo/bar/baz"


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [COMP()](/reference/sharpmush-help/comp-function/#comp)
- [element()](/reference/sharpmush-help/element-function/#element)
- [setq()](/reference/sharpmush-help/setq-function/#setq)
- [R()](/reference/sharpmush-help/r-function/#r)
- [WILDCARDS](/reference/sharpmush-help/wildcards/#wildcards)

</nav>

