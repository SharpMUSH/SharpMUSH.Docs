---
title: "preformat()"
description: "SharpMUSH documentation for preformat()"
sidebar:
  hidden: true
---

## preformat()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`preformat(<text>)`

Says *&lt;text&gt;* is laid out by its own spacing: a table, a map, a listing.

The portal collapses runs of spaces and uses a variable width font, so anything drawn with spaces needs this around it or its columns will not line up there. The portal gets `<pre>`. A Pueblo client and a terminal get the text with its spaces as they are, since they lay it out that way already.

[align()](/reference/sharpmush-help/align/#align), lalign() and [TABLE()](/reference/sharpmush-help/table-function/#table) already say it for themselves, as do tables and code blocks in help and wiki text. This is for columns you draw yourself.

### Example
```sharp
> &cmd`who Globals=$+who: @nspemit %#=preformat(u(fun`who))
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [align()](/reference/sharpmush-help/align/#align)
- [TABLE()](/reference/sharpmush-help/table-function/#table)
- [pueblo client enhancements](/reference/sharpmush-help/pueblo/#client-enhancements)

</nav>

