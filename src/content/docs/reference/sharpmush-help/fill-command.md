---
title: "@fill"
description: "SharpMUSH documentation for @fill"
---

<!-- help-article
{
  "corpus": "help",
  "id": "fill-command",
  "lookup": "@fill",
  "since": "unreleased",
  "aliases": [],
  "sections": []
}
-->
## @fill

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`@fill <id>`

Fills in a form made by [FORM()](/reference/sharpmush-help/form-function/#form) or [FORMTRIGGER()](/reference/sharpmush-help/formtrigger-function/#formtrigger) one question at a time, for a client that cannot draw it. The form shows its id under its fields; `There is no form <id>.` means no form has it.

Answer each question and press Enter. A choice takes its name or number, and `%r` starts a new line in a field of several lines. An empty line keeps the field's answer as it is. `.back` goes back a question, and `@input/cancel` leaves.

At the end you see every answer and what sending does; type `yes` to send it. A form left fifteen minutes without an answer is not sent.

```sharp
> @fill e13fff11
Filling in a form. Type .back to go back a question, or @input/cancel to leave.
Character name (1 of 2, required).
> Wren
Faction (2 of 2). Choose 1 Crown, 2 Guild, 3 Free.
> 2
Character name: Wren
Faction: Guild
Send it as: +apply Wren=Guild  Type yes to send it.
> yes
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FORM()](/reference/sharpmush-help/form-function/#form)
- [FORMTRIGGER()](/reference/sharpmush-help/formtrigger-function/#formtrigger)
- [@INPUT](/reference/sharpmush-help/input-command/#input)

</nav>

