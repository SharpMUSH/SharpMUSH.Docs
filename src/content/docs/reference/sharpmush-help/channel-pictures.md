---
title: "Channel Pictures"
description: "SharpMUSH documentation for Channel Pictures"
sidebar:
  hidden: true
---

## Channel Pictures

The fourth argument to cemit() and nscemit(), *\<picture\>*, is a picture the web portal shows beside the line; a MU* client shows nothing of it. It is a character you control, by dbref or objid, whose portal picture is used, or an https image URL. Any other value returns `#-1 INVALID PICTURE`, and a character you do not control returns `#-1 PERMISSION DENIED`.

```
> think cemit(Public, The tower bell rings., 1, https://example.com/bell.png)
```

Output: `<Public> The tower bell rings.` In the web portal, the line has the bell picture beside it.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@cemit](/reference/sharpmush-help/cemit-command/#cemit)

</nav>

