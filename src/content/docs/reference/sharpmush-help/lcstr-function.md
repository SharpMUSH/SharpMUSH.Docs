---
title: "lcstr()"
description: "SharpMUSH documentation for lcstr()"
sidebar:
  hidden: true
---

## lcstr()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lcstr(<string>)`<br>
`lcstr2(<string>)`

  Returns `<string>` with all letters converted to lowercase.

  lcstr2() does the same thing, except that ansi colors and other markup are stripped.

  Example:
```sharp
say lcstr(Foo BAR bAz)
You say, "foo bar baz"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CAPSTR()](/reference/sharpmush-help/capstr-function/#capstr)
- [UCSTR()](/reference/sharpmush-help/ucstr-function/#ucstr)

</nav>

