---
title: "cmdmenu()"
description: "SharpMUSH documentation for cmdmenu()"
sidebar:
  hidden: true
---

## cmdmenu()

<p class="help-since">Since SharpMUSH 1.1.2</p>


`cmdmenu(<string>, <command>[, <label>, <command>, <label>...])`

Outputs *&lt;string&gt;* as a menu of commands, each command followed by its label. A command with an empty label, or none at the end, is shown as itself. The web portal shows each choice's command as its tooltip. [lcmdmenu()](/reference/sharpmush-help/lcmdmenu-function/#lcmdmenu) takes the commands and labels as two lists instead.

MXP clients such as Mudlet and MUSHclient run the first command on a click and list them all on a right-click. The web portal lists them all on a click or a right-click; a click runs a menu of one command at once. Pueblo clients, which have no menus, get a link to the first command, as [cmdlink()](/reference/sharpmush-help/cmdlink-function/#cmdlink) makes. Every other client gets *&lt;string&gt;* alone.

cmdmenu() is open to everyone, as cmdlink() is: a choice runs as whoever clicks it, as if they typed it. Empty commands are left out, and with none left cmdmenu() returns *&lt;string&gt;*. A command containing a control character is `#-1 INVALID ARGUMENT`, and more than 20 commands is `#-1 TOO MANY CHOICES`.

### Example
```sharp
> think cmdmenu(Wren,look Wren,Look,+finger Wren,Finger)
Wren
```

Output: `Wren`. A Mudlet player clicks it to look at Wren, or right-clicks it to choose Look or Finger.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LCMDMENU()](/reference/sharpmush-help/lcmdmenu-function/#lcmdmenu)
- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions)

</nav>

