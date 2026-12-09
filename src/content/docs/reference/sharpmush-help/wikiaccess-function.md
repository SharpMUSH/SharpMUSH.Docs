---
title: "wikiaccess()"
description: "SharpMUSH documentation for wikiaccess()"
sidebar:
  hidden: true
---

## wikiaccess()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `wikiaccess(<page>, <action>)`
- `wikiaccess(<page>, <action>, <player>)`

Returns 1 when you, or *&lt;player&gt;*, may take *&lt;action&gt;* on a wiki page, and 0
when not. *&lt;action&gt;* is `read`, `edit` or `delete`. The answer weighs the
global permission for the action and everything the page's namespace,
categories and the page itself require; see [wiki permissions](/reference/sharpmush-help/wiki-administration/#wiki-permissions). `@wiki/access`
says why.

Asking about another player needs `wiki.admin`. A page you may not read, or a
draft, returns #-1 NO SUCH WIKI PAGE, as [WIKI()](/reference/sharpmush-help/wiki-function/#wiki) does. A listed private page
you are not a member of, but may otherwise read, returns 0 for `read`: you see its title, never its
text. See [wiki listed pages](/reference/sharpmush-help/wiki-administration/#listed-private-pages).

### Example

```sharp
> think wikiaccess(combat_primer, edit)
1
> think wikiaccess(combat_primer, edit, *Alice)
0
```

**See Also:**
- [WIKI()](/reference/sharpmush-help/wiki-function/#wiki)
- [wiki permissions](/reference/sharpmush-help/wiki-administration/#wiki-permissions)
