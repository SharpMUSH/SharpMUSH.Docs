---
title: "trace()"
description: "SharpMUSH documentation for trace()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "trace-function",
  "lookup": "trace()",
  "since": "1.0.0",
  "aliases": [
    "trace"
  ],
  "sections": []
}
-->
## trace()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`trace(<expression>)`

Evaluates `<expression>` with debug output on, as if you had the DEBUG flag, and returns the result. Turn debug output on for one part of an attribute this way, without setting the flag.

This function comes from TinyMUX. RhostMUSH's trace() and chktrace() set and check the TRACE flag instead; a RhostMUSH import rewrites them to set and check the DEBUG flag.

```sharp
> think trace(add(1,2))
#3! add(1,2) => 3
3
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DEBUG](/reference/sharpmush-help/debug/#debug)

</nav>

