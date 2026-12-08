---
title: "u2default()"
description: "SharpMUSH documentation for u2default()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "u2default-function",
  "lookup": "u2default()",
  "since": "0.9.0",
  "aliases": [
    "U2LDEFAULT()",
    "u2default",
    "u2ldefault"
  ],
  "sections": []
}
-->
## u2default()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`u2default([<object>/]<attribute>, <default>[, <arg0>[, ... , <arg31>]])`<br>
`u2ldefault([<object>/]<attribute>, <default>[, <arg0>[, ... , <arg31>]])`

u2default() is udefault() with the attribute run as the calling object, as u2() runs it. When the attribute exists, it is evaluated with the `<arg>`s as %0 onward; when it does not, `<default>` is evaluated instead. Only the one that is used is evaluated.

u2ldefault() does the same, and also keeps the q-registers safe while it runs, as uldefault() does.

Examples:
```sharp
> &JOIN #123=%0-%1
> think u2default(#123/JOIN, none, a, b)
a-b
> think u2default(#123/MISSING, none, a, b)
none
```

u2default() and u2ldefault() come from RhostMUSH and take the same arguments.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [u2local()](/reference/sharpmush-help/u2local-function/#u2local)
- [UDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)
- [ULDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)

</nav>

