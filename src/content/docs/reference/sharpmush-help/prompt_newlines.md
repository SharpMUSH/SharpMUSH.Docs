---
title: "PROMPT_NEWLINES"
description: "SharpMUSH documentation for PROMPT_NEWLINES"
sidebar:
  hidden: true
---

## PROMPT_NEWLINES

<p class="help-since">Since SharpMUSH 0.9.0</p>

`PROMPT_NEWLINES [1|0]`

This socket-level command is used to indicate whether a newline should be sent after the telnet GOAHEAD code issued by @prompt/prompt() to telnet-capable clients. By default, in order to maximize portability, newlines are sent.

Some clients, like TinyFugue, are smart enough to interpret GOAHEAD and treat prompts specially by putting them into their input window. These clients do not require the newline, and sending the newline results in a blank line in their output window. The 'PROMPT_NEWLINES 0' command can be used to disable the newline and is recommended for users with these clients.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@prompt](/reference/sharpmush-help/prompt-command/#prompt)
- [PEMIT()](/reference/sharpmush-help/pemit-function/#pemit)
- [TERMINFO()](/reference/sharpmush-help/terminfo-function/#terminfo)
- [@SOCKSET](/reference/sharpmush-help/sockset-command/#sockset)
- [@nsprompt](/reference/sharpmush-help/nspemit-command/#nspemit)
- [NSPROMPT()](/reference/sharpmush-help/pemit-function/#pemit)

</nav>

