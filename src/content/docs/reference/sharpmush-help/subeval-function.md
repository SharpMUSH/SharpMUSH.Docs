---
title: "subeval()"
description: "SharpMUSH documentation for subeval()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "subeval-function",
  "lookup": "subeval()",
  "since": "0.9.0",
  "aliases": [
    "subeval"
  ],
  "sections": []
}
-->
## subeval()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`subeval(<string>)`

Evaluates the `%` substitutions and `\` escapes in *&lt;string&gt;* and nothing else. Function calls, braces, and everything between brackets stay as written, `%l` gives nothing, and spaces are not compressed. Use it with [get()](/reference/sharpmush-help/get-function/#get) or [v()](/reference/sharpmush-help/v-function/#v) to control when the text in an attribute is evaluated.

This function comes from TinyMUX.

```sharp
> &TEXT me=%n says [add(1,2)]
> think subeval(v(TEXT))
One says [add(1,2)]
```

Output: `%n` became the name of the player who typed the command, and the function call stayed as text.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [S()](/reference/sharpmush-help/s-function/#s)
- [OBJEVAL()](/reference/sharpmush-help/objeval-function/#objeval)
- [V()](/reference/sharpmush-help/v-function/#v)

</nav>

