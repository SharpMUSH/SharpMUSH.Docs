---
title: "allof()"
description: "SharpMUSH documentation for allof()"
sidebar:
  hidden: true
---

## allof()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`allof(<expr>[, ... , <exprN>], <osep>)`<br>
`allof(<expr>)`

  Evaluates every `<expr>` argument (including side-effects) and returns the results of those which are true, in a list separated by `<osep>`. The output separator can be a string of any length (including an empty string; use %b for a space). With one argument, as TinyMUX takes it, that argument is the only `<expr>`.

  The meaning of true or false depends on configuration options as explained in the 'BOOLEAN VALUES' help topics.
```sharp
    > &s me=Bats are similar to Rats which are afraid of Cats
    > say allof(grab(v(s),rats),grab(v(s),mats),grab(v(s),bats),)
    You say, "RatsBats"
```

```sharp
    > say allof(#-1,#101,#2970,,#-3,0,#319,null(This Doesn't Count),|)
    You say, "#101|#2970|#319"
```

```sharp
    > say allof(foo, 0, #-1, bar, baz,)
    You say, "foobarbaz"
```

```sharp
    > say allof(foo, 0, #-1, bar, baz,%b)
    You say, "foo bar baz"
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FIRSTOF()](/reference/sharpmush-help/firstof-function/#firstof)
- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [STRFIRSTOF()](/reference/sharpmush-help/strfirstof-function/#strfirstof)
- [FILTER()](/reference/sharpmush-help/filter-function/#filter)
- [STRALLOF()](/reference/sharpmush-help/strfirstof-function/#strfirstof)

</nav>

