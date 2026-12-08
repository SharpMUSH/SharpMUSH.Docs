---
title: "get"
description: "SharpMUSH documentation for get"
sidebar:
  hidden: true
---

## get

<p class="help-since">Since SharpMUSH 0.9.0</p>

`get <object>`<br>
`get <box>'s <object>`

The first form of this command lets you pick up `<object>` from your current location. The second form allows you to take `<object>` from inside `<box>`'s inventory.

In both cases, you must pass `<object>`'s Basic @lock, and the @lock/take of it's location.

To get an object from someone else's inventory, the possessive_get @config option must be true (and, if `<box>` is a disconnected player, so must possessive_get_d). `<box>` must also be set ENTER_OK.

'take' is usually an alias for the 'get' command.

`get/quiet` leaves out the success message and @osuccess; @asuccess still runs. With the `mux_quiet` @config option on, it leaves out @osuccess and @asuccess instead, and only when you control the object; you still see the success message.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [ENTER_OK](/reference/sharpmush-help/enter_ok/#enter_ok)
- [give](/reference/sharpmush-help/give/#give)
- [drop](/reference/sharpmush-help/drop/#drop)
- [@asuccess](/reference/sharpmush-help/asuccess-command/#asuccess)
- [inventory](/reference/sharpmush-help/inventory/#inventory)

</nav>

