---
title: "pemit()"
description: "SharpMUSH documentation for pemit()"
sidebar:
  hidden: true
---

## pemit()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`pemit(<object list|port numbers>, <message>)`<br>
`nspemit(<object list|port numbers>, <message>)`<br>
`prompt(<object list>, <message>)`<br>
`nsprompt(<object list>, <message>)`

  With an `<object list>`, pemit() will send each object on the list a message, as per the @pemit/list command. It returns nothing. It respects page-locks and HAVEN flags on players. With `<port numbers>`, pemit() sends the message to the specified ports only, like @pemit/port/list.

  nspemit() works like @nspemit/list.

  prompt() adds a telnet GOAHEAD to the end of the message, as per the @prompt command. nsprompt() that works like @nsprompt.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@prompt](/reference/sharpmush-help/prompt-command/#prompt)
- [@nspemit](/reference/sharpmush-help/nspemit-command/#nspemit)
- [PROMPT_NEWLINES](/reference/sharpmush-help/prompt_newlines/#prompt_newlines)

</nav>

