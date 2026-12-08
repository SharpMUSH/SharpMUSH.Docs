---
title: "firstof()"
description: "SharpMUSH documentation for firstof()"
sidebar:
  hidden: true
---

## firstof()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`firstof([<expr>, ... , <exprN>][, <default>])`

  Returns the first evaluated `<expr>` that is true. If no `<expr>` arguments are true, `<default>` is returned.

  The meaning of true or false is dependent on configuration options as explained in the 'BOOLEAN VALUES' help topics.

  This function evaluates arguments one at a time, stopping as soon as one is true.

  Examples:
```sharp
say firstof(0,2)
You say, "2"
```

    > say firstof(10,11,0)<br>
    You say, "10"

    > say firstof(grab(the cat,mommy),grab(in the hat,daddy),#-1 Error)<br>
    You say, "#-1 Error"

    > say firstof(get(%#/royal cheese),#-1 This Has No Meaning,0,)<br>
    You say, ""


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ALLOF()](/reference/sharpmush-help/allof-function/#allof)
- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [STRFIRSTOF()](/reference/sharpmush-help/strfirstof-function/#strfirstof)
- [FILTER()](/reference/sharpmush-help/filter-function/#filter)
- [FIRST()](/reference/sharpmush-help/first-function/#first)

</nav>

