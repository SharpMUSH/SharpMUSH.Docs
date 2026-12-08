---
title: "bypass()"
description: "SharpMUSH documentation for bypass()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "bypass-function",
  "lookup": "bypass()",
  "since": "1.0.0",
  "aliases": [
    "bypass"
  ],
  "sections": []
}
-->
## bypass()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`bypass([<on>])`

Does nothing and returns nothing. In RhostMUSH it lets a global function that replaces a built-in one call the built-in. Here, [fn()](/reference/sharpmush-help/fn-function/#fn) always calls the built-in.

bypass() comes from RhostMUSH.

```sharp
> think [bypass(1)]done
done
```

Output: bypass() adds nothing.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [fn()](/reference/sharpmush-help/fn-function/#fn)
- [@function](/reference/sharpmush-help/function-command/#function)

</nav>

