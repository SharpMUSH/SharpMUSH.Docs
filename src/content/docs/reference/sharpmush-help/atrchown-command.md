---
title: "@atrchown"
description: "SharpMUSH documentation for @atrchown"
sidebar:
  hidden: true
---

## @atrchown

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@atrchown <object>/<attribute>=<new owner>`

This command changes the ownership of the attribute `<attribute>` on `<object>` to `<new owner>`. You can only @atrchown attributes which you can set. Wizards can @atrchown to any player, while mortals can only @atrchown attributes to themselves. `<new owner>` is `me` or a player's name, found wherever they are. Only players can own attributes, so a thing, room or exit you can see stands for its owner. `@chown <object>/<attribute>=<new owner>` does the same.

`<attribute>` may be a wildcard pattern (see [wildcards](/reference/sharpmush-help/wildcards/#wildcards)). Then every attribute of `<object>`'s own that matches and that you can see changes owner, and each one is reported by name. PennMUSH takes one attribute at a time; patterns are a SharpMUSH addition.
```sharp
> @atrchown Widget/CMD`**=me
```
Output: one "Attribute &lt;name&gt; owner changed." line for each attribute under CMD on Widget.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@atrlock](/reference/sharpmush-help/atrlock-command/#atrlock)
- [@chown](/reference/sharpmush-help/chown-command/#chown)
- [OWNER()](/reference/sharpmush-help/owner-function/#owner)
- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes)

</nav>

