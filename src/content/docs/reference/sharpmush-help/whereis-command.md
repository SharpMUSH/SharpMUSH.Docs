---
title: "@whereis"
description: "SharpMUSH documentation for @whereis"
sidebar:
  hidden: true
---

## @whereis

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@whereis <player>`

If `<player>` is not set UNFINDABLE, this command will tell you where the player is. It will also inform the player that you attempted to locate their position, and whether you succeeded or not.

`@whereis` outputs the player's location, as `loc()` returns it.

To avoid being found this way, just do: `@set me=UNFINDABLE`

### Example
```sharp
> @whereis Moonchilde
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [UNFINDABLE](/reference/sharpmush-help/unfindable/#unfindable)
- [LOC()](/reference/sharpmush-help/loc-function/#loc)
- [WHERE()](/reference/sharpmush-help/where-function/#where)

</nav>

