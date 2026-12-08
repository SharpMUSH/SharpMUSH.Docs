---
title: "@prompt"
description: "SharpMUSH documentation for @prompt"
sidebar:
  hidden: true
---

## @prompt

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@prompt[/<switch>] <dbref list>[=<message>]`

A variation of `@pemit/list` that adds a telnet GOAHEAD control code to the end of messages sent to players. Players with clients that handle GOAHEAD may get the message as a prompt in their client's input area.

If `<message>` is omitted, an empty prompt is sent.

@prompt supports the following @pemit switches: `/silent`, `/noisy`, `/spoof`, `/noeval`


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@pemit](/reference/sharpmush-help/pemit-command/#pemit)
- [@nspemit](/reference/sharpmush-help/nspemit-command/#nspemit)
- [PEMIT()](/reference/sharpmush-help/pemit-function/#pemit)
- [PROMPT_NEWLINES](/reference/sharpmush-help/prompt_newlines/#prompt_newlines)
- [@nsprompt](/reference/sharpmush-help/nspemit-command/#nspemit)
- [NSPROMPT()](/reference/sharpmush-help/pemit-function/#pemit)

</nav>

