---
title: "@open"
description: "SharpMUSH documentation for @open"
sidebar:
  hidden: true
---

## @open

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@open[/quiet] <exit name>[=<destination>,<return exit name>,<source room>,<dbref>,<return dbref>]`

This command opens an exit, named `<exit name>`, in your current location, or in `<source room>` if one is given. Exits can only be opened from rooms. If a `<destination>` is given, the exit will be linked (as per @link) to that object. If you don't have permission to link to `<destination>`, the exit will be created but unlinked.

`@open` outputs the new exit's dbref, as `open()` returns it. With `/quiet`, the lines about what was made are left out. You are still told when something can't be made.

If `<return exit name>` is given, the MUSH will attempt to open an exit back from `<destination>` and link it to `<exit name>`'s source.

Both `<exit name>` and `<return exit name>` can include any number of aliases for the exits, separated by semicolons. See [@name](/reference/sharpmush-help/name-command/#name) for details.

Wizards and objects with the PICK_DBREFS power can specify garbage dbrefs to use for the exit and return exit.

To open an exit in a room, you must control the room, have the Open_Anywhere @power, or the room must be set OPEN_OK and you must pass its @lock/open.

### Example
```sharp
> @open Up <U>;up;u;climb=#255, Down <D>;down;d;fall
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [EXITS](/reference/sharpmush-help/exits/#exits)
- [@link](/reference/sharpmush-help/link-command/#link)
- [@dig](/reference/sharpmush-help/dig-command/#dig)
- [OPEN()](/reference/sharpmush-help/open-function/#open)
- [OPEN_OK](/reference/sharpmush-help/open_ok/#open_ok)

</nav>

