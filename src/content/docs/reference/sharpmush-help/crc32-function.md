---
title: "crc32()"
description: "SharpMUSH documentation for crc32()"
sidebar:
  hidden: true
---

## crc32()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`crc32([<string1>[, ... <stringN>]])`

  Returns the CRC-32 checksum of the strings as one unsigned number. The strings are checked one after another, so crc32(ab, c) is the same as crc32(abc). Markup is left out, and the text is read as UTF-8.

  Examples:
```sharp
think crc32(MUX)
629126998
think crc32(M, UX)
629126998
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DIGEST()](/reference/sharpmush-help/digest-function/#digest)
- [SHA1()](/reference/sharpmush-help/sha1-function/#sha1)

</nav>

