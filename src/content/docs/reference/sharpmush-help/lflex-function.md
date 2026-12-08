---
title: "lflex()"
description: "SharpMUSH documentation for lflex()"
sidebar:
  hidden: true
---

## lflex()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`lflex(<options>, <items>[, <delimiter>])`

[FLEX()](/reference/sharpmush-help/flex-function/#flex) with its items given as one list, split on *&lt;delimiter&gt;* (a space when none is given), so a row can be as long as a list another function made. Each item is text, a layout or an [ITEM()](/reference/sharpmush-help/item-function/#item), as in flex(). It takes [flex() options](/reference/sharpmush-help/flex-function/#options). An empty list draws nothing.

The text of a layout is its box art, so a list of layouts needs a delimiter its art never holds: `^` rather than `|` or a space.

### Example
```sharp
> think lflex({{"sep":" | ","width":40}},iter(Strength Agility Wits,item(##,10),,^),^)
Strength   | Agility    | Wits
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FLEX()](/reference/sharpmush-help/flex-function/#flex)
- [ITEM()](/reference/sharpmush-help/item-function/#item)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

