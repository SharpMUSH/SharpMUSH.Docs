---
title: "ofparse()"
description: "SharpMUSH documentation for ofparse()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "ofparse-function",
  "lookup": "ofparse()",
  "since": "1.0.0",
  "aliases": [
    "ofparse"
  ],
  "sections": []
}
-->
## ofparse()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`ofparse(<type>[, <value>, ... ], <default>)`<br>
`ofparse(<type>[, <value>, ... ], <separator>)`

Evaluates each `<value>` in turn and returns the ones `<type>` picks.

| Type | Returns | Last argument |
| --- | --- | --- |
| 1 | the first true value | `<default>` |
| 2 | every true value | `<separator>` |
| 3 | the first false value | `<default>` |
| 4 | every false value | `<separator>` |
| 5 | the first value that is not empty | `<default>` |
| 6 | every value that is not empty | `<separator>` |
| 7 | nothing, when a value is empty | `<default>` |
| 8 | every empty value | `<separator>` |

The odd types stop at the first value that counts, and return `<default>` when none does. The even types join what they keep with the first character of `<separator>`. A false value is empty, blank, `0`, or starts with `#-`, so `0.0` is true. Types 1, 2, 5 and 6 work as [firstof()](/reference/sharpmush-help/firstof-function/#firstof), [allof()](/reference/sharpmush-help/allof-function/#allof), [strfirstof()](/reference/sharpmush-help/strfirstof-function/#strfirstof) and [strallof()](/reference/sharpmush-help/strfirstof-function/#strfirstof). ofparse() comes from RhostMUSH.

```sharp
> think ofparse(1,0,#-1,first,second,none)
first
```

Output: the first true value.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [firstof()](/reference/sharpmush-help/firstof-function/#firstof)
- [allof()](/reference/sharpmush-help/allof-function/#allof)

</nav>

