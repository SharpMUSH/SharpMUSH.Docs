---
title: "@adestroy"
description: "SharpMUSH documentation for @adestroy"
sidebar:
  hidden: true
---

## @adestroy
`@adestroy <object>[=<action list>]`

The adestroy attribute is triggered when `<object>` is @destroyed. It can only be set by wizards. Because the attribute is triggered when `<object>` is @destroyed, not when the object is actually purged from the database, it's possible for `<object>` to be @undestroyed after the adestroy has run.

Please note that there are no destroy or odestroy attributes.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)
- [@undestroy](/reference/sharpmush-help/undestroy-command/#undestroy)
- [EVENTS](/reference/sharpmush-help/events/#events)

</nav>

