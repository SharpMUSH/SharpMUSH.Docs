---
title: "cansee()"
description: "SharpMUSH documentation for cansee()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "cansee-function",
  "lookup": "cansee()",
  "since": "0.9.0",
  "aliases": [
    "cansee",
    "chkreality()",
    "chkreality"
  ],
  "sections": []
}
-->
## cansee()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`cansee(<viewer>, <target>)`<br>
`chkreality(<viewer>, <target>)`

`cansee()` returns 1 when `<viewer>` receives a layer `<target>` transmits, or both are the same object, else 0. It compares the layers only, whether or not reality is enabled.

`chkreality()` returns 1 when `<viewer>` perceives `<target>` under [@reality](/reference/sharpmush-help/reality/#reality) as it stands: always, while reality is disabled.

Neither checks DARK, locks or where the two are. You must control both objects. A dbref is taken as it stands, so you can ask about objects you cannot perceive.

```sharp
> think cansee(%#,#10) cansee(#10,%#)
0 1
```

Output: `#10` transmits only `ghost`, which you do not receive, while it receives your `normal`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [rxlevel()](/reference/sharpmush-help/rxlevel-function/#rxlevel)
- [@reality perception rules](/reference/sharpmush-help/reality/#perception-rules)

</nav>

