---
title: "ltree()"
description: "SharpMUSH documentation for ltree()"
sidebar:
  hidden: true
---

## ltree()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`ltree(<options>, <items>[, <delimiter>])`

[TREE()](/reference/sharpmush-help/tree-function/#tree) with its top-level items given as one list, split on *&lt;delimiter&gt;* (a space when none is given). Each item is text, a layout or a [NODE()](/reference/sharpmush-help/node-function/#node) or [LNODE()](/reference/sharpmush-help/lnode-function/#lnode), as in tree(). It takes [tree() options](/reference/sharpmush-help/tree-function/#options). An empty list draws nothing.

A tree's guide lines hold `|` and spaces, so a list of nodes needs another delimiter, such as `^`.

### Example
```sharp
> think ltree({{"width":40}},iter(Public Staff,lnode(##,switch(##,Public,+chat +ooc,+admin)),,^),^)
Public
|- +chat
`- +ooc
Staff
`- +admin
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TREE()](/reference/sharpmush-help/tree-function/#tree)
- [LNODE()](/reference/sharpmush-help/lnode-function/#lnode)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

