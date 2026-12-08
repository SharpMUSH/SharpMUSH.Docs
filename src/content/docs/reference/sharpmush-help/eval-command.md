---
title: "@eval"
description: "SharpMUSH documentation for @eval"
---

<!-- help-article
{
  "corpus": "help",
  "id": "eval-command",
  "lookup": "@eval",
  "since": "0.9.0",
  "aliases": [],
  "sections": []
}
-->
## @eval

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@eval <expression>`

@eval evaluates `<expression>` and shows nothing. It runs functions for what they do, as think does without the output.

@eval comes from RhostMUSH and TinyMUX.

```sharp
> @eval [pemit(me, Hello)]
Hello
> @eval [add(1, 2)]
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [think](/reference/sharpmush-help/think/#think)

</nav>

