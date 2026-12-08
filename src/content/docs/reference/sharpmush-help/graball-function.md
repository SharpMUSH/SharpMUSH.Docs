---
title: "graball()"
description: "SharpMUSH documentation for graball()"
sidebar:
  hidden: true
---

## graball()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`graball(<list>, <pattern>[, <delim>[, <osep>]])`<br>
`regraball(<list>, <regexp>[, <delim>[, <osep>]])`<br>
`regraballi(<list>, <regexp>[, <delim>[, <osep>]])`

  These functions work identically to the grab() and regrab()/regrabi() functions, except they return all matches, not just the first: They return all words in the `<list>` which match `<pattern>`. If none match, an empty string is returned. `<delim>` defaults to a space, and `<osep>` defaults to `<delim>`.

  Examples:
```sharp
say graball(This is a test of a test,test)
You say, "test test"
say graball(This|is|testing|a|test,tes*,|)
You say, "testing|test"
say regraball(This is testing a test,s$)
You say, "This is"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [element()](/reference/sharpmush-help/element-function/#element)
- [GRAB()](/reference/sharpmush-help/grab-function/#grab)
- [regmatch()](/reference/sharpmush-help/regmatch-function/#regmatch)

</nav>

