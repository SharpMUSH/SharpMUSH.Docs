---
title: "theme()"
description: "SharpMUSH documentation for theme()"
sidebar:
  hidden: true
---

## theme()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`theme(<theme>)`

Writes *&lt;theme&gt;* out in full as JSON: its name, whether it is for a dark or light background, and each colour with the standard colour a sixteen-colour client is sent. *&lt;theme&gt;* is anything the `"theme"` option takes; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes). A theme made from a seed colour can be made once and kept:

```sharp
think set(me,MYTHEME:[theme({{"seed":"#d08770","harmony":"split"}})])
think box(Hello,,30,json(object,theme,v(MYTHEME)))
```

`&MYTHEME me=...` would keep the `[theme(...)]` call as written instead of the theme it makes. [SET()](/reference/sharpmush-help/set-function/#set) tells you the attribute was set, as `@set` does.

The result is read back as it is, so it can be edited and passed on.

### Example
```sharp
> think json_query(theme(nord),get,colors,primary,rgb)
"#81a1c1"
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [THEMES()](/reference/sharpmush-help/themes-function/#themes)
- [SWATCH()](/reference/sharpmush-help/swatch-function/#swatch)
- [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes)

</nav>

