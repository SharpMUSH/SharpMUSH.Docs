---
title: "url_unescape()"
description: "SharpMUSH documentation for url_unescape()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "url-unescape-function",
  "lookup": "url_unescape()",
  "since": "0.9.0",
  "aliases": [
    "url_unescape"
  ],
  "sections": []
}
-->
## url_unescape()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`url_unescape(<string>)`

Decodes a percent-encoded *&lt;string&gt;*: each `%XX` becomes the byte it names, read as UTF-8, and each `+` becomes a space, as in a submitted web form. [urldecode()](/reference/sharpmush-help/urldecode-function/#urldecode) decodes `%XX` the same way but keeps `+` as it is.

This function comes from TinyMUX.

```sharp
> think url_unescape(hello+world%21)
hello world!
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [URLDECODE()](/reference/sharpmush-help/urldecode-function/#urldecode)
- [URLENCODE()](/reference/sharpmush-help/urlencode-function/#urlencode)

</nav>

