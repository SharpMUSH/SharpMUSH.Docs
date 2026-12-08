---
title: "parenstr()"
description: "SharpMUSH documentation for parenstr()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "parenstr-function",
  "lookup": "parenstr()",
  "since": "1.0.0",
  "aliases": [
    "parenstr"
  ],
  "sections": []
}
-->
## parenstr()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`parenstr(<string>)`<br>
`parenstr(<part>[, ... , <partN>])`

Returns `<string>`, unevaluated, with each bracket, parenthesis and brace coloured by how deep it is. The first closer without its opener, or else the last opener left open, is bold red, and the text after it is not coloured. A character after `%` or `\` is not counted. Commas are part of `<string>`. When `<string>` starts with `!`, only the mismatch is coloured.

The parser still reads the argument to find where it ends, so a `)` that closes nothing outside brackets ends it early. Check stored code with [parenmatch()](/reference/sharpmush-help/parenmatch-function/#parenmatch). parenstr() comes from RhostMUSH.

```sharp
> think parenstr([add(1,2))])
[add(1,2))]
```

Output: the brackets coloured; the second `)` is red.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [parenmatch()](/reference/sharpmush-help/parenmatch-function/#parenmatch)
- [syntaxdiagnostics()](/reference/sharpmush-help/syntaxdiagnostics-function/#syntaxdiagnostics)

</nav>

