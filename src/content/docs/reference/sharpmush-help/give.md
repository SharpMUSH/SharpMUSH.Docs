---
title: "give"
description: "SharpMUSH documentation for give"
sidebar:
  hidden: true
---

## give

<p class="help-since">Since SharpMUSH 0.9.0</p>

`give <recipient>=<object>`

SharpMUSH has no money: `give <recipient>=<number>` only answers "Money transfer will not be implemented.", and the `/silent` switch has no effect.

`give/quiet` leaves out your GIVE/OGIVE messages and the object's SUCCESS/OSUCCESS; the action attributes and the recipient's RECEIVE messages still run. With the `mux_quiet` @config option on, it is a wizard's switch and leaves out only the default "You gave" and "gave you" notices.

This command gives an `<object>` from your inventory to `<recipient>`. The recipient must be set ENTER_OK or controlled by you, and you must pass his @lock/from. You must also pass `<object>`'s @lock/give, and `<object>` must pass `<recipient>`'s @lock/receive. When you give an object successfully, your GIVE/OGIVE/AGIVE attributes, `<recipient>`'s RECEIVE/ORECEIVE/ARECEIVE attributes, and `<object>`'s SUCCESS/ASUCCESS/OSUCCESS attributes are all triggered.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@payment](/reference/sharpmush-help/apayment-command/#apayment)
- [@cost](/reference/sharpmush-help/cost-command/#cost)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [inventory](/reference/sharpmush-help/inventory/#inventory)
- [@receive](/reference/sharpmush-help/receive-command/#receive)
- [@give](/reference/sharpmush-help/give-command/#give)
- [buy](/reference/sharpmush-help/buy/#buy)
- [@asuccess](/reference/sharpmush-help/asuccess-command/#asuccess)
- [@agive](/reference/sharpmush-help/give-command/#give)

</nav>

