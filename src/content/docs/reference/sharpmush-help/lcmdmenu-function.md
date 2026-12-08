---
title: "lcmdmenu()"
description: "SharpMUSH documentation for lcmdmenu()"
sidebar:
  hidden: true
---

## lcmdmenu()

<p class="help-since">Since SharpMUSH 1.1.2</p>


`lcmdmenu(<string>, <commands>[, <labels>[, <hint>]])`

Outputs *&lt;string&gt;* as a menu, as [cmdmenu()](/reference/sharpmush-help/cmdmenu-function/#cmdmenu) does, from two lists separated by `|`: *&lt;labels&gt;* has one label at each command's place. A command with no label is shown as itself. *&lt;hint&gt;*, when given, is shown as a tooltip.

A command cannot contain `|`, since that separates them. Empty commands are left out, a control character is `#-1 INVALID ARGUMENT`, and more than 20 commands is `#-1 TOO MANY CHOICES`.

### Example
```sharp
> think lcmdmenu(Wren,look Wren|+finger Wren,Look|Finger,Wren of the Marsh)
Wren
```

Output: `Wren`, with the tooltip "Wren of the Marsh". A Mudlet player right-clicks it to choose Look or Finger.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CMDMENU()](/reference/sharpmush-help/cmdmenu-function/#cmdmenu)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions)

</nav>

