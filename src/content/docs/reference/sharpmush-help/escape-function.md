---
title: "escape()"
description: "SharpMUSH documentation for escape()"
sidebar:
  hidden: true
---

## escape()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`escape(<string>)`

  The escape() function "escapes out" potentially "dangerous" characters, preventing function evaluation in the next pass of the parser. It returns `<string>` after adding the escape character ('\') at the beginning of the string, and before the following characters:

  %  ;  [  ]  {  }  \ ( ) , ^ $

  This function prevents code injection in strings entered by players. It is only needed when `<string>` will be passed through a command or function which will evaluate it again, which can usually be avoided. Since the function preserves the original string, it is, in most cases, a better choice than secure(), but decompose() is often better still.

  Marked list separators in `<string>` lose their mark, as with unmark(): see [list separators](/reference/sharpmush-help/list-separators/#list-separators).


<nav class="help-see-also" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DECOMPOSE()](/reference/sharpmush-help/decompose-function/#decompose)
- [SECURE()](/reference/sharpmush-help/secure-function/#secure)
- [UNMARK()](/reference/sharpmush-help/unmark-function/#unmark)
- []]
- [escapex()](/reference/sharpmush-help/escapex-function/#escapex)
- [SECUREX()](/reference/sharpmush-help/securex-function/#securex)

</nav>

