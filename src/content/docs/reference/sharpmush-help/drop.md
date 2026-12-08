---
title: "drop"
description: "SharpMUSH documentation for drop"
sidebar:
  hidden: true
---

## drop

<p class="help-since">Since SharpMUSH 0.9.0</p>

`drop <object>`

Drops `<object>`, if you are presently carrying it. If the room the object is dropped in has a DROP-TO set, the object may automatically be sent to another location.

In order to drop an object, you must pass it's Drop lock and your location's DropIn lock.

`drop/quiet` leaves out the drop message and @odrop; @adrop still runs. With the `mux_quiet` @config option on, it leaves out @odrop and @adrop instead, and only when you control the object; you still see the drop message.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [empty](/reference/sharpmush-help/empty/#empty)
- [get](/reference/sharpmush-help/get/#get)
- [STICKY](/reference/sharpmush-help/sticky/#sticky)
- [DROP-TOS](/reference/sharpmush-help/drop-tos/#drop-tos)
- [@drop](/reference/sharpmush-help/adrop-command/#adrop)

</nav>

