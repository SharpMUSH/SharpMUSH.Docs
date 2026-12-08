---
title: "cmdlink()"
description: "SharpMUSH documentation for cmdlink()"
sidebar:
  hidden: true
---

## cmdlink()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`cmdlink(<string>, <command>[, <hint>])`

Outputs *&lt;string&gt;* as a link that runs *&lt;command&gt;* when clicked. *&lt;hint&gt;*, which defaults to *&lt;command&gt;*, is shown as a tooltip.

Each client gets the link in its own dialect: `<a xch_cmd>` for Pueblo, `<send href>` for MXP, a clickable link in the web portal. Every other client gets *&lt;string&gt;* alone. This is why a command link is a function of its own: one written with tagwrap() works in only one of those clients.

cmdlink() is SharpMUSH's own. Anyone may use it, so a room, a description or a player's pose can carry a link. A click runs the command as the reader, as if typed. `@function/restrict` can close it again (see [restrict built-in](/reference/sharpmush-help/restrict/#changing-a-built-ins-restriction)). A *&lt;command&gt;* containing a control character (a line break, a tab, an escape) is `#-1 INVALID ARGUMENT`: a line break would have the client send the rest as a second command, and the others are not part of any command a player could type.

Clicking a link sends *&lt;command&gt;* as if the reader had typed it, so it runs as whoever clicks, not as the object that made the link, and anyone can type the same line. A command behind a link checks who is running it (`%#`) the way any command does. [Chat Cards](https://sharpmush.com/guides/chat-cards/) on the SharpMUSH documentation site works through an example.

All of *&lt;string&gt;* is the link, spaces included. To line a link up in a column, pad outside it: `ljust(cmdlink(Look,look),20)` links only `Look`.

### Example
```sharp
> think cmdlink(Who is online?,+who,List the connected players)
> think [ljust(cmdlink(Look,look),20)]|Next field
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CMDMENU()](/reference/sharpmush-help/cmdmenu-function/#cmdmenu)
- [TAGWRAP()](/reference/sharpmush-help/tagwrap-function/#tagwrap)
- [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions)

</nav>

