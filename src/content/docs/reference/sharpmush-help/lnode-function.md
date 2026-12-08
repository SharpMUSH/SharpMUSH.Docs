---
title: "lnode()"
description: "SharpMUSH documentation for lnode()"
sidebar:
  hidden: true
---

## lnode()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`lnode(<content>, <children>[, <delimiter>])`

[NODE()](/reference/sharpmush-help/node-function/#node) with its children given as one list, split on *&lt;delimiter&gt;* (a space when none is given). Each child is text, a layout or another node. Used on its own, lnode() draws a tree with *&lt;content&gt;* at the top; an empty list draws *&lt;content&gt;* alone.

### Example
```sharp
> think lnode(Mail,Inbox Sent Drafts)
Mail
|- Inbox
|- Sent
`- Drafts
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NODE()](/reference/sharpmush-help/node-function/#node)
- [LTREE()](/reference/sharpmush-help/ltree-function/#ltree)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [GRAPH_FOLD()](/reference/sharpmush-help/graph-fold-function/#graph_fold)

</nav>

