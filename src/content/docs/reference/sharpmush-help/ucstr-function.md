---
title: "ucstr()"
description: "SharpMUSH documentation for ucstr()"
sidebar:
  hidden: true
---

## ucstr()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`ucstr(<string>)`<br>
`ucstr2(<string>)`

  Returns `<string>` with all letters converted to uppercase.

  ucstr2() does the same thing except that ansi colors and other markup are stripped, and the returned string might be a different length.

  Example:
```sharp
say ucstr(Foo BAR baz)
You say, "FOO BAR BAZ"
say ucstr2(gr[chr(252)]n)
```

  The second example says "GRUN" with an umlaut on the U; `chr(252)` is u with an umlaut.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LCSTR()](/reference/sharpmush-help/lcstr-function/#lcstr)
- [CAPSTR()](/reference/sharpmush-help/capstr-function/#capstr)

</nav>

