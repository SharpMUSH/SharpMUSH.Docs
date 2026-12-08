---
title: "clone()"
description: "SharpMUSH documentation for clone()"
sidebar:
  hidden: true
---

## clone()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`clone(<object>[, <new name>[, <dbref>[, preserve]]])`

  This function clones `<object>`, as per @clone, and returns the dbref number of the clone, or #-1 if the object could not be cloned.

  The clone will have the same name as the original object unless you give a `<new name>` for it. Normally, the clone will be created with the first available dbref, but wizards and objects with the PICK_DBREFS power may give an unused `<dbref>` to use instead.

  If the optional fourth argument is the string preserve, acts as @clone/preserve.<br>
  Note: If @create or @clone is restricted or disabled, clone() will also be restricted/disabled.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@clone](/reference/sharpmush-help/clone-command/#clone)
- [CREATE()](/reference/sharpmush-help/create-function/#create)
- [DIG()](/reference/sharpmush-help/dig-function/#dig)
- [OPEN()](/reference/sharpmush-help/open-function/#open)

</nav>

