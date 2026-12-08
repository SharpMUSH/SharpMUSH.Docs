---
title: "mailalias()"
description: "SharpMUSH documentation for mailalias()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "mailalias-function",
  "lookup": "mailalias()",
  "since": "0.9.0",
  "aliases": [
    "mailalias"
  ],
  "sections": []
}
-->
## mailalias()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`mailalias(<alias>[, <type>])`

mailalias() returns the members of the mail alias `<alias>` as dbrefs separated by spaces. The alias may be written with or without its `+`. An alias that does not exist gives nothing.

Type 1 asks RhostMUSH for the alias's lock. SharpMUSH aliases say who may use them with @malias/use instead of a lock, so type 1 gives nothing.

Only wizards may use mailalias().

```sharp
> @malias +staff=Alice Bob
> think mailalias(staff)
#12 #15
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [malias()](/reference/sharpmush-help/malias-function/#malias)
- [@malias](/reference/sharpmush-help/malias-command/#malias)

</nav>

