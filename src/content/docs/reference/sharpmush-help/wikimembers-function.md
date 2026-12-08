---
title: "wikimembers()"
description: "SharpMUSH documentation for wikimembers()"
sidebar:
  hidden: true
---

## wikimembers()

<p class="help-since">Since SharpMUSH 1.1.0</p>


- `wikimembers(<page>)`

Returns the members of a private page, leads first, each as `<member>/<level>`: a character's objid or `role:<slug>`, then `reader`, `contributor` or `lead`. A page without members returns nothing. Only a member, or a `wiki.admin` holder, sees a private page at all; for anyone else it is #-1 NO SUCH WIKI PAGE, as [WIKI()](/reference/sharpmush-help/wiki-function/#wiki) answers. See [wiki private pages](/reference/sharpmush-help/wiki-administration/#private-pages).

### Example

```sharp
> think wikimembers(Harbour Fire)
#21:1795247513255/lead #22:1795247514515/contributor role:city-watch/reader
```

**See Also:**
- [WIKIMEMBER()](/reference/sharpmush-help/wikimember-function/#wikimember)
- [wiki private pages](/reference/sharpmush-help/wiki-administration/#private-pages)
