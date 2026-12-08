---
title: "@create"
description: "SharpMUSH documentation for @create"
sidebar:
  hidden: true
---

## @create

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@create <name>[=<cost>[,<dbref>]]`

This command creates a new thing called `<name>`. SharpMUSH has no money, so creating an object costs nothing and `<cost>` is accepted and ignored.

`@create` outputs the new thing's dbref, as `create()` returns it.

When quotas are enabled, each object you create uses part of your building quota; see [@quota](/reference/sharpmush-help/quota-command/#quota).

Wizards and objects with the PICK_DBREFS power can also specify the `<dbref>` of a garbage object to use when creating the object. Otherwise, the object is given the next available dbref.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [give](/reference/sharpmush-help/give/#give)
- [@quota](/reference/sharpmush-help/quota-command/#quota)
- [MONEY](/reference/sharpmush-help/money/#money)
- [@clone](/reference/sharpmush-help/clone-command/#clone)
- [CREATE()](/reference/sharpmush-help/create-function/#create)
- [@dig](/reference/sharpmush-help/dig-command/#dig)
- [@open](/reference/sharpmush-help/open-command/#open)
- [@pcreate](/reference/sharpmush-help/pcreate-command/#pcreate)
- [@aclone](/reference/sharpmush-help/aclone-command/#aclone)
- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)

</nav>

