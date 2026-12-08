---
title: "sha1()"
description: "SharpMUSH documentation for sha1()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "sha1-function",
  "lookup": "sha1()",
  "since": "0.9.0",
  "aliases": [],
  "sections": []
}
-->
## sha1()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sha1([<string>])`

Returns the SHA-1 digest of *&lt;string&gt;* as 40 upper-case hexadecimal digits. Markup is left out, and the text is read as UTF-8. [digest()](/reference/sharpmush-help/digest-function/#digest) gives the same digest in lower case with `digest(sha1, <string>)`.

This function comes from TinyMUX.

```sharp
> think sha1(abc)
A9993E364706816ABA3E25717850C26C9CD0D89D
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DIGEST()](/reference/sharpmush-help/digest-function/#digest)
- [CRC32()](/reference/sharpmush-help/crc32-function/#crc32)

</nav>

