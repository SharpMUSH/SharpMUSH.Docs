---
title: "pose()"
description: "SharpMUSH documentation for pose()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "pose-function",
  "lookup": "pose()",
  "since": "1.0.0",
  "aliases": [],
  "sections": []
}
-->
## pose()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`pose(<object>, <text>[, <prefix>])`

Returns what `<object>` saying or posing `<text>` looks like, without anyone hearing it. `<text>` is read as [SPEAK()](/reference/sharpmush-help/speak/#speak) reads it: `:` poses, `;` poses with no space, and anything else is said. `<prefix>` goes in front of the result.

This function comes from TinyMUX.

```sharp
> think pose(me,:waves.)
Alice waves.
> think pose(me,Hello,<OOC>)
<OOC>Alice says, "Hello"
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SPEAK()](/reference/sharpmush-help/speak/#speak)
- [POSE](/reference/sharpmush-help/pose/)
- [SAY](/reference/sharpmush-help/quote/)

</nav>

