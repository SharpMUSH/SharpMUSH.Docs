---
title: "before()"
description: "SharpMUSH documentation for before()"
sidebar:
  hidden: true
---

## before()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`before(<string1>[, <string2>])`

  Returns the portion of `<string1>` that occurs before `<string2>`. If `<string2>` isn't in `<string1>`, `<string1>` is returned. This is case-sensitive. An empty `<string2>` is a space. Without `<string2>`, as TinyMUX takes it, the spaces at both ends of `<string1>` are trimmed first.

```sharp
think before(%b%babc def)
abc
```

  Examples:
```sharp
say before(foo bar baz,bar)
You say, "foo"
say before(foo bar baz,r)
You say, "foo ba"
say before(foo bar baz,a)
You say, "foo b"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [AFTER()](/reference/sharpmush-help/after-function/#after)
- [FIRST()](/reference/sharpmush-help/first-function/#first)
- [LAST()](/reference/sharpmush-help/last-function/#last)
- [STR()](/reference/sharpmush-help/str-function/#str)

</nav>

