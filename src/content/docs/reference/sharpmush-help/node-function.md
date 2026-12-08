---
title: "node()"
description: "SharpMUSH documentation for node()"
sidebar:
  hidden: true
---

## node()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`node(<content>[, <child1>[, ... , <childN>]])`

One item of a [TREE()](/reference/sharpmush-help/tree-function/#tree) and the items under it. Each child is text, a layout, or another node(). Used on its own, node() draws a tree with *&lt;content&gt;* at the top.

### Example
```sharp
> think node(Mail,Inbox,Sent)
Mail
|- Inbox
`- Sent
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TREE()](/reference/sharpmush-help/tree-function/#tree)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [LNODE()](/reference/sharpmush-help/lnode-function/#lnode)

</nav>

