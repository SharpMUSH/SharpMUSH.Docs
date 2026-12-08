---
title: "unmark()"
description: "SharpMUSH documentation for unmark()"
sidebar:
  hidden: true
---

## unmark()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`unmark(<string>)`

  Returns `<string>` with its marked list separators unmarked and its colour kept, so nothing in it splits a list on a marked delimiter. Use it on text a player typed before it goes into a list: a player can write `%*<|>` in a command's arguments as they can write colour. secure() and escape() unmark their text too. See [list separators](/reference/sharpmush-help/list-separators/#list-separators).

  Examples:
```sharp
think words(a%*<|>b, %*<|>)
2
think words(unmark(a%*<|>b), %*<|>)
1
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [list separators](/reference/sharpmush-help/list-separators/#list-separators)
- [SECURE()](/reference/sharpmush-help/secure-function/#secure)
- [ESCAPE()](/reference/sharpmush-help/escape-function/#escape)
- [DECOMPOSE()](/reference/sharpmush-help/decompose-function/#decompose)

</nav>

