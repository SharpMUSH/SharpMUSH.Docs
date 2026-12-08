---
title: "index()"
description: "SharpMUSH documentation for index()"
sidebar:
  hidden: true
---

## index()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`index(<list>, <character>, <first>, <length>)`

  This function is similar to extract(), except that it requires four arguments, while extract() uses defaults for its arguments if they aren't given. The function returns `<length>` items starting from the `<first>` position. Trailing spaces are trimmed.

  Examples:
```sharp
say index(Cup of Tea | Mug of Beer | Glass of Wine, |, 2, 1)
You say, "Mug of Beer"
```

    > say index(%rtoy boat^%rblue tribble^%rcute doll^%rred ball,^,2,2)<br>
    You say, "<br>
    blue tribble^<br>
    cute doll"


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [EXTRACT()](/reference/sharpmush-help/extract-function/#extract)
- [ELEMENTS()](/reference/sharpmush-help/elements-function/#elements)
- [GRAB()](/reference/sharpmush-help/grab-function/#grab)

</nav>

