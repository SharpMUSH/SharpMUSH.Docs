---
title: "foldercurrent()"
description: "SharpMUSH documentation for foldercurrent()"
sidebar:
  hidden: true
---

## foldercurrent()

`foldercurrent(<player>[, <shared>])`<br>
`folderlist(<player>)`

- **foldercurrent()**: the player's current folder. RhostMUSH's shared folders have no counterpart, so a true *\<shared\>* gives nothing.
- **folderlist()**: the player's folders, `Incoming` first.

```sharp
> think [foldercurrent(*Bob)]|[folderlist(*Bob)]
Incoming|Incoming Work
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [Mail Functions](/reference/sharpmush-help/mail-functions/#mail-functions)
- [@mail](/reference/sharpmush-help/mail/#mail)

</nav>


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [rhostmush mail functions](/reference/sharpmush-help/rhost-mail-functions/#rhostmush-mail-functions)

</nav>

