---
title: "nameqm()"
description: "SharpMUSH documentation for nameqm()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "nameqm-function",
  "lookup": "nameqm()",
  "since": "0.9.0",
  "aliases": [
    "nameqm"
  ],
  "sections": []
}
-->
## nameqm()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`nameqm(<register>, <label>[, ... , <register>, <label>])`

nameqm() gives each register its label, as nameq()'s two-argument form does, for each pair in turn. A pair with either half empty is `#-1 ARGUMENTS EXPECTED`, and nameqm() never removes a label. The other errors are nameq()'s.

nameqm() comes from RhostMUSH.

```sharp
> think [setqm(0, red, 1, blue)][nameqm(0, first, 1, second)]%q<first> %q<second>
red blue
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [nameq()](/reference/sharpmush-help/nameq-function/#nameq)
- [setqm()](/reference/sharpmush-help/setqm-function/#setqm)

</nav>

