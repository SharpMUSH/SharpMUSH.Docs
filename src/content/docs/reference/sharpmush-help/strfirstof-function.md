---
title: "strfirstof()"
description: "SharpMUSH documentation for strfirstof()"
sidebar:
  hidden: true
---

## strfirstof()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strfirstof(<expr>[, ... , <exprN>], <default>)`<br>
`strallof(<expr>[, ... , <exprN>], <osep>)`<br>
`strfirstof(<expr>)`<br>
`strallof(<expr>)`

  strfirstof() returns the first `<expr>` which evaluates to a non-empty string (a string at least 1 character long). If all `<expr>`s evaluate empty, `<default>` is returned instead.

  strallof() returns all `<expr>`s which evaluate to non-empty strings, with each expression separated by `<osep>`. With one argument, as TinyMUX takes it, that argument is the only `<expr>`; strfirstof() with one returns it.

  Examples:
```sharp
say strfirstof(,  ,@@(Nothing),foo,default)
You say, "foo"
```

    > say strfirstof(get(%#/fullname), u(%#/ansiname), %n)<br>
    You say, "Mike"

    > say strallof(,  ,foo,@@(Nothing),%b,bar|baz,#-1,|)<br>
    You say, "foo| |bar|baz|#-1"


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ALLOF()](/reference/sharpmush-help/allof-function/#allof)
- [FIRSTOF()](/reference/sharpmush-help/firstof-function/#firstof)
- [FIRST()](/reference/sharpmush-help/first-function/#first)
- [STRLEN()](/reference/sharpmush-help/strlen-function/#strlen)
- [CAT()](/reference/sharpmush-help/cat-function/#cat)
- [DEFAULT()](/reference/sharpmush-help/default-function/#default)

</nav>

