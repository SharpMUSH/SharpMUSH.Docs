---
title: "syntaxdiagnostics()"
description: "SharpMUSH documentation for syntaxdiagnostics()"
sidebar:
  hidden: true
---

## syntaxdiagnostics()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`syntaxdiagnostics(<object>/<attribute>[, function|command])`

  Reads stored softcode without evaluating it and returns a JSON array of parser diagnostics. Each
  diagnostic contains `severity`, `line`, `column`, and `message`; line and column numbers start at
  1. An empty array means the source is syntactically valid.

  If the type is omitted, the function infers it from the attribute's `FUNSYNTAX` or `CMDSYNTAX`
  flag. This checks syntax only; it does not prove that the code will succeed at runtime.

```sharp
&TOTAL me=add(1,2)
think syntaxdiagnostics(me/TOTAL,function)
```

  Output: `[]`, since the code parses.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@editor](/reference/sharpmush-help/editor-command/#editor)
- [GET()](/reference/sharpmush-help/get-function/#get)
- [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags)
- [parenmatch()](/reference/sharpmush-help/parenmatch-function/#parenmatch)
- [parenstr()](/reference/sharpmush-help/parenstr-function/#parenstr)

</nav>

