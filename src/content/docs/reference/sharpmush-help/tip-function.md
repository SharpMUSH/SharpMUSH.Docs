---
title: "tip()"
description: "SharpMUSH documentation for tip()"
sidebar:
  hidden: true
---

## tip()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`tip(<text>, <explanation>)`

*&lt;text&gt;* with *&lt;explanation&gt;* beside it. The portal shows the explanation in a card when the reader points at or focuses the text; every other client gets `text (explanation)`. The explanation keeps its colour, links and moments.

### Example
```sharp
> think tip(AC 15,Armour Class: 10 + Dex + armour)
AC 15 (Armour Class: 10 + Dex + armour)
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [COPY()](/reference/sharpmush-help/copy-function/#copy)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)

</nav>

