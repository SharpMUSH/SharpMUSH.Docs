---
title: "lcrumbs()"
description: "SharpMUSH documentation for lcrumbs()"
sidebar:
  hidden: true
---

## lcrumbs()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`lcrumbs(<list>[, <delimiter>[, <options>]])`

[CRUMBS()](/reference/sharpmush-help/crumbs-function/#crumbs) with its items in one list, the last the page the reader is on. *&lt;delimiter&gt;* splits the list; a space by default. *&lt;options&gt;* takes `"width"`, `"theme"`, `"class"` and `"id"`; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples
```sharp
> think lcrumbs(Wiki|Rules|Combat,|)
Wiki > Rules > Combat
> think lcrumbs(Wiki Rules Combat)
Wiki > Rules > Combat
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CRUMBS()](/reference/sharpmush-help/crumbs-function/#crumbs)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

