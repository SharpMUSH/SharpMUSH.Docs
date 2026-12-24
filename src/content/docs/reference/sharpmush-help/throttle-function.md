---
title: "throttle()"
description: "SharpMUSH documentation for throttle()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "throttle-function",
  "lookup": "throttle()",
  "since": "unreleased",
  "aliases": [],
  "sections": []
}
-->
## throttle()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`throttle(<player>[, <limit>])`

Returns the input and output limits that apply to a player, as a `|`-separated list of `<limit> <value>`, or the value of one `<limit>`. A value is a number or `none`. You may read your own; anyone else's needs the `players.moderate` permission. [@throttle](/reference/sharpmush-help/throttle-command/#throttle) explains the limits.

```sharp
> think throttle(me)
input_limit 5242880|input_rate none|output_limit 5242880|output_rate none
> think throttle(*Mallory, input_rate)
20
```

Output: your own limits, then how many lines a minute Mallory may send.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@throttle](/reference/sharpmush-help/throttle-command/#throttle)

</nav>

