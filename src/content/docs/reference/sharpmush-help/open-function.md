---
title: "open()"
description: "SharpMUSH documentation for open()"
sidebar:
  hidden: true
---

## open()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`open(<exit name>[, <destination>[, <source>[, <dbref>]]])`

  This function attempts to open an exit named `<exit name>`. The exit will be opened in the room `<source>`, if given, or the caller's current location if no `<source>` is specified.

  If a `<destination>` is given, it will attempt to link the exit to `<destination>` after opening it.

  Wizards and objects with the PICK_DBREFS power can specify an unused dbref for the new exit.

  It returns the dbref of the newly created exit, or #-1 on error.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@open](/reference/sharpmush-help/open-command/#open)
- [@link](/reference/sharpmush-help/link-command/#link)
- [DIG()](/reference/sharpmush-help/dig-function/#dig)
- [LINK()](/reference/sharpmush-help/link-function/#link)
- [CREATE()](/reference/sharpmush-help/create-function/#create)
- [PCREATE()](/reference/sharpmush-help/pcreate-function/#pcreate)
- [CLONE()](/reference/sharpmush-help/clone-function/#clone)

</nav>

