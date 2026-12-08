---
title: "@ulock"
description: "SharpMUSH documentation for @ulock"
sidebar:
  hidden: true
---

## @ulock

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@ulock <object>[=<key>]`<br>
`@uunlock <object>`

These commands set the Use lock for `<object>` to `<key>`, or clear the Use lock. They are deprecated, and should be replaced with

`@lock/use <object>[=<key>]`<br>
and<br>
`@lock/use <object>`

The Use lock determines who is allowed to "use" the object or trigger any $-commands or ^-listens on the object.

To only lock who can use $-commands, use `@lock/command`. To only lock who can trigger ^-listens, use `@lock/listen`.

Example: if I want everyone but Bob to be able to use my toy, I would "`@lock/use toy=!*Bob`". If I want only Bob to be able to use it, I would "`@lock/use toy==*Bob`".


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [use](/reference/sharpmush-help/use/#use)
- [locktypes](/reference/sharpmush-help/locktypes/#lock-types)

</nav>

