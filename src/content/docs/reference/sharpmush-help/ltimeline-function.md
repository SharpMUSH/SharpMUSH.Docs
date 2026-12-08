---
title: "ltimeline()"
description: "SharpMUSH documentation for ltimeline()"
sidebar:
  hidden: true
---

## ltimeline()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`ltimeline(<options>, <list>[, <delimiter>])`

[TIMELINE()](/reference/sharpmush-help/timeline-function/#timeline) with its dates and entries in one list that alternates them: `when|entry|when|entry`. *&lt;delimiter&gt;* splits the list; a space by default, so dates with spaces in them need another one. The list must split into pairs, or it returns `#-1 LIST MUST HOLD PAIRS`. An empty list draws nothing.

*&lt;options&gt;* are [timeline() options](/reference/sharpmush-help/timeline-function/#options).

### Examples
```sharp
> think ltimeline({{}},Dec 1|Raya joins House Venn|Dec 12|The duel,|)
Dec 1  o Raya joins House Venn
Dec 12 o The duel
> think ltimeline({{}},Dec1 Joined Dec4)
#-1 LIST MUST HOLD PAIRS
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TIMELINE()](/reference/sharpmush-help/timeline-function/#timeline)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

