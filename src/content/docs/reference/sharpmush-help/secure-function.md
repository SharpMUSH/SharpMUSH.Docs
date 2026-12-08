---
title: "secure()"
description: "SharpMUSH documentation for secure()"
sidebar:
  hidden: true
---

## secure()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`secure(<string>)`

  This function returns `<string>` with all "dangerous" characters replaced by spaces. Dangerous characters are<br>
    ( ) [ ] { } $ % , ^ ;<br>
  Note that the use of this function is very rarely needed.

  Marked list separators in `<string>` lose their mark, as with unmark(): see [list separators](/reference/sharpmush-help/list-separators/#list-separators).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DECOMPOSE()](/reference/sharpmush-help/decompose-function/#decompose)
- [ESCAPE()](/reference/sharpmush-help/escape-function/#escape)
- [UNMARK()](/reference/sharpmush-help/unmark-function/#unmark)
- [escapex()](/reference/sharpmush-help/escapex-function/#escapex)
- [SECUREX()](/reference/sharpmush-help/securex-function/#securex)

</nav>

