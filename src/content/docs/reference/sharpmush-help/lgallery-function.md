---
title: "lgallery()"
description: "SharpMUSH documentation for lgallery()"
sidebar:
  hidden: true
---

## lgallery()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`lgallery(<options>, <list>[, <delimiter>])`

[GALLERY()](/reference/sharpmush-help/gallery-function/#gallery) with its items in one list, for code that only knows its pictures when it runs, such as one from each character in a room. *&lt;delimiter&gt;* splits the list; a space by default, so captions with spaces in them need another one. An empty list draws nothing.

*&lt;options&gt;* are [gallery() options](/reference/sharpmush-help/gallery-function/#options).

### Examples
```sharp
> think lgallery(,[image(https://example.com/wren.png,Wren at the lamp)]Wren|[image(https://example.com/tam.png,Tam on the pier)]Tam,|)
[Wren at the lamp]
Wren
[Tam on the pier]
Tam
```

Output: what a client set to show descriptions sees, as for [GALLERY()](/reference/sharpmush-help/gallery-function/#gallery).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [GALLERY()](/reference/sharpmush-help/gallery-function/#gallery)
- [IMAGE()](/reference/sharpmush-help/image-function/#image)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

