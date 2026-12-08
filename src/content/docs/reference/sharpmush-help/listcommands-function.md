---
title: "listcommands()"
description: "SharpMUSH documentation for listcommands()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "listcommands-function",
  "lookup": "listcommands()",
  "since": "0.9.0",
  "aliases": [
    "listcommands"
  ],
  "sections": []
}
-->
## listcommands()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`listcommands([<type>])`

listcommands() returns the commands you may run, sorted and in lower case, separated by spaces.

- Type 0, or none, lists the built-in commands.
- Type 1 lists the commands added with @command/add.
- Type 2 lists both, the built-in ones first.
- Type 3 lists the @&lt;attribute&gt; commands that set an attribute, such as @describe.

listcommands() comes from RhostMUSH.

```sharp
> think member(listcommands(),think)
1
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@command](/reference/sharpmush-help/command/#command)
- [lcmds()](/reference/sharpmush-help/lcmds-function/#lcmds)

</nav>

