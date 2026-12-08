---
title: "@receive"
description: "SharpMUSH documentation for @receive"
sidebar:
  hidden: true
---

## @receive
`@receive <recipient>[=<message>]`<br>
`@oreceive <recipient>[=<message>]`<br>
`@areceive <recipient>[=<action list>]`

These attributes contain the message shown `<recipient>` when he receives an object (via 'get' or 'give'), the message shown to others in `<recipient>`'s location when he receives an object, and the actions to be taken by `<recipient>` when he receives an object, respectively.

In all cases, %0 is the dbref of the object received. If the object was 'give'n, %1 will be the dbref of the giver.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [give](/reference/sharpmush-help/give/#give)
- [get](/reference/sharpmush-help/get/#get)
- [@give](/reference/sharpmush-help/give-command/#give)
- [@asuccess](/reference/sharpmush-help/asuccess-command/#asuccess)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

