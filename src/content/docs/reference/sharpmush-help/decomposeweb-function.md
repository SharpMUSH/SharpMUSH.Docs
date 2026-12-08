---
title: "decomposeweb()"
description: "SharpMUSH documentation for decomposeweb()"
sidebar:
  hidden: true
---

## decomposeweb()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`decomposeweb(<string>)`

  Returns `<string>` as HTML, ready to place in a web page. Characters such as `<` and `&` in the text are encoded, and colour, links, tags and other markup are written as the HTML the web portal uses for them.

  Example:
```sharp
think decomposeweb(a<b> [ansi(hr,red)])
a&lt;b&gt; <span style="color: var(--ms-ansi-9, #ff5555)">red</span>
```

  This is a SharpMUSH function; PennMUSH has no decomposeweb().


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DECOMPOSE()](/reference/sharpmush-help/decompose-function/#decompose)
- [ansi()](/reference/sharpmush-help/ansi-function/#ansi)
- [RENDER()](/reference/sharpmush-help/render-function/#render)

</nav>

