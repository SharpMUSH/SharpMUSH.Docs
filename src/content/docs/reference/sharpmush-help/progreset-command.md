---
title: "@progreset"
description: "SharpMUSH documentation for @progreset"
---

<!-- help-article
{
  "corpus": "help",
  "id": "progreset-command",
  "lookup": "@progreset",
  "since": "1.0.0",
  "aliases": [
    "@rhost_progreset"
  ],
  "sections": []
}
-->
## @progreset

<p class="help-since">Since SharpMUSH 1.0.0</p>


`@progreset <player>[=<prompt>]`

@progreset gives the player's running [@program](/reference/sharpmush-help/program-command/#program) a new prompt, of at most 80 characters. For a player in no program, it takes no prompt and instead clears a prompt left on their screen. You must control the player.

@progreset is RhostMUSH's command, reached under that dialect (see [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config)); its own name everywhere is @rhost_progreset.

```sharp
> @program me=Box/ASK
> |@progreset me=Colour?
Program prompt customized.
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@program](/reference/sharpmush-help/program-command/#program)

</nav>

