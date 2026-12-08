---
title: "dig()"
description: "SharpMUSH documentation for dig()"
sidebar:
  hidden: true
---

## dig()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`dig(<name>[, <exit to>[, <exit from>[, <room dbref>, <to dbref>, <from dbref>]]])`

  This function digs a room called `<name>`, and optionally opens and links `<exit to>` and `<exit from>`, like the normal @dig command. It returns the dbref number of the new room.

  Wizards and objects with the PICK_DBREFS power can supply optional fourth through sixth arguments to specify unused dbrefs for the new room and exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@dig](/reference/sharpmush-help/dig-command/#dig)
- [OPEN()](/reference/sharpmush-help/open-function/#open)
- [@open](/reference/sharpmush-help/open-command/#open)
- [CREATE()](/reference/sharpmush-help/create-function/#create)
- [PCREATE()](/reference/sharpmush-help/pcreate-function/#pcreate)
- [CLONE()](/reference/sharpmush-help/clone-function/#clone)
- [LASTCREATE()](/reference/sharpmush-help/lastcreate-function/#lastcreate)

</nav>

