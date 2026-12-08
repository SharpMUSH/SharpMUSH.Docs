---
title: "create()"
description: "SharpMUSH documentation for create()"
sidebar:
  hidden: true
---

## create()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`create(<object>[, <cost>[, <dbref>]])`

   This function creates an object with name `<object>`, and returns the dbref number of the created object. It returns #-1 on error. The `<cost>` argument is accepted but ignored.

   Wizards and objects with the PICK_DBREFS power may also specify an unused `<dbref>` for the new object.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@create](/reference/sharpmush-help/create-command/#create)
- [PCREATE()](/reference/sharpmush-help/pcreate-function/#pcreate)
- [DIG()](/reference/sharpmush-help/dig-function/#dig)
- [OPEN()](/reference/sharpmush-help/open-function/#open)
- [LASTCREATE()](/reference/sharpmush-help/lastcreate-function/#lastcreate)

</nav>

