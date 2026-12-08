---
title: "attrib_set#()"
description: "SharpMUSH documentation for attrib_set#()"
sidebar:
  hidden: true
---

## attrib_set#()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`attrib_set#(<object>/<attrib>[, <value>])`

  Sets or clears an attribute exactly as [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set) does, and returns `<object>`'s name followed by the `<object>`/`<attribute>` pair it was given, rather than the empty string. Use it when the calling code wants to report what it just set. On failure it returns the same error attrib_set() would.

  This is a SharpMUSH function; PennMUSH has no attrib_set#().

  **It cannot currently be called.** The parser's function-name token does not admit `#`, so
  `attrib_set#(me/foo, bar)` is never recognised as a call and the text is returned unchanged. Use
  [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set) until that is fixed.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set)
- [SET()](/reference/sharpmush-help/set-function/#set)

</nav>

