---
title: "nsiter()"
description: "SharpMUSH documentation for nsiter()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "nsiter-function",
  "lookup": "nsiter()",
  "since": "0.9.0",
  "aliases": [
    "nsiter"
  ],
  "sections": []
}
-->
## nsiter()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`nsiter(<list>, <pattern>[, <delimiter>])`

nsiter() works like iter(), but runs the results together with nothing between them. It evaluates `<pattern>` once for each word of `<list>`, where "##" stands for the word and "#@" for its position, counting from 1. Words are separated by `<delimiter>`, or by spaces if it is not given.

Examples:
```sharp
> think nsiter(a b c, ##-#@)
a-1b-2c-3
> think nsiter(This is a test, strlen(##))
4214
> think nsiter(lnum(4), --+)
--+--+--+--+
```

nsiter() comes from RhostMUSH and takes the same arguments.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [iter()](/reference/sharpmush-help/iter-function/#iter)
- [citer()](/reference/sharpmush-help/citer-function/#citer)
- [inf()](/reference/sharpmush-help/inf-function/#inf)

</nav>

