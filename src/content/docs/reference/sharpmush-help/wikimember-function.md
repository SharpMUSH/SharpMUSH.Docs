---
title: "wikimember()"
description: "SharpMUSH documentation for wikimember()"
sidebar:
  hidden: true
---

## wikimember()

<p class="help-since">Since SharpMUSH 1.1.0</p>


- `wikimember(<page>)`
- `wikimember(<page>, <player>)`

Returns your level in a private page, or *&lt;player&gt;*'s: `reader`, `contributor` or `lead`, and `lead` for a `wiki.admin` holder. A page without members returns nothing, and so does a player who is not in one you can see. A private page you are not in is #-1 NO SUCH WIKI PAGE, as [WIKI()](/reference/sharpmush-help/wiki-function/#wiki) answers. A role's holders have the role's level. Asking about another player needs `wiki.admin`.

### Example

```sharp
> think wikimember(Harbour Fire)
lead
> think wikimember(Harbour Fire, *Rui)
reader
```

**See Also:**
- [WIKIMEMBERS()](/reference/sharpmush-help/wikimembers-function/#wikimembers)
- [WIKIACCESS()](/reference/sharpmush-help/wikiaccess-function/#wikiaccess)
- [wiki private pages](/reference/sharpmush-help/wiki-administration/#private-pages)
