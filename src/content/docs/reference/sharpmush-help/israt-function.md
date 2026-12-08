---
title: "israt()"
description: "SharpMUSH documentation for israt()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "israt-function",
  "lookup": "israt()",
  "since": "0.9.0",
  "aliases": [
    "israt"
  ],
  "sections": []
}
-->
## israt()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`israt(<string>)`

Returns 1 if *&lt;string&gt;* is a decimal number, and 0 otherwise. The number may have a leading `+` or `-` and spaces around it, and needs at least one digit, before or after an optional decimal point. Unlike [isnum()](/reference/sharpmush-help/isnum-function/#isnum), an exponent such as `1E20` and the words `NaN`, `Inf` and `Ind` are not decimal numbers.

This function comes from TinyMUX.

```sharp
> think [israt(22223.0000)] [israt(+77)] [israt(1E20)]
1 1 0
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ISINT()](/reference/sharpmush-help/isint-function/#isint)
- [ISNUM()](/reference/sharpmush-help/isnum-function/#isnum)

</nav>

