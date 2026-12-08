---
title: "parenmatch()"
description: "SharpMUSH documentation for parenmatch()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "parenmatch-function",
  "lookup": "parenmatch()",
  "since": "1.0.0",
  "aliases": [
    "parenmatch"
  ],
  "sections": []
}
-->
## parenmatch()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`parenmatch([<object>/]<attribute>[, <type>[, <key>[, <spacing>]]])`

Returns an attribute's text with its brackets, parentheses and braces coloured as [parenstr()](/reference/sharpmush-help/parenstr-function/#parenstr) colours them, the first mismatch in bold red. `<object>` is `me` when left out, and the attribute is read as [get()](/reference/sharpmush-help/get-function/#get) reads it.

- A `<type>` of 1 colours only the mismatch.
- `<key>` is accepted for RhostMUSH code and changes nothing.
- `<spacing>` adds spaces up to the mismatch: `s` after `,` and `;` and around `=`, `p` inside parentheses, `b` inside brackets and `B` inside braces.

parenmatch() comes from RhostMUSH.

```sharp
> &check me=[add(1,2))]
> think parenmatch(check,,,bps)
[ add( 1, 2 ) )]
```

Output: the code spaced out; the second `)` is red.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [parenstr()](/reference/sharpmush-help/parenstr-function/#parenstr)
- [syntaxdiagnostics()](/reference/sharpmush-help/syntaxdiagnostics-function/#syntaxdiagnostics)

</nav>

