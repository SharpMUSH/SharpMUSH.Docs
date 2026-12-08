---
title: "@atrlock"
description: "SharpMUSH documentation for @atrlock"
sidebar:
  hidden: true
---

## @atrlock

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@atrlock <object>/<attribute>`<br>
`@atrlock <object>/<attribute>=[on|off]`

The first form of this command tells you whether or not the given attribute is locked (whether it has the "locked" attribute flag set).

The second form attempts to lock (for 'on') or unlock (for 'off') the given attribute. You automatically gain ownership of the attribute (as per @atrchown) when you lock it. Locked attributes cannot be altered by anyone but Wizards and the attribute's owner (though the owner may be unable to alter the attribute for other reasons, such as not controlling `<object>`). You must be able to set an attribute in order to lock it.

If you wish to lock an attribute without gaining ownership, you can set it "locked" with `@set <obj>/<attr>=locked` - be aware that you'll be unable to make any changes to the attribute after this, including unlocking it!

`<attribute>` may be a wildcard pattern (see [wildcards](/reference/sharpmush-help/wildcards/#wildcards)). Then both forms act on every attribute of `<object>`'s own that matches and that you can see, and each line names its attribute. PennMUSH takes one attribute at a time; patterns are a SharpMUSH addition.
```sharp
> @atrlock Widget/CMD`*=on
```
Output: one "Attribute &lt;name&gt; locked." line for each attribute directly under CMD on Widget.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ATRLOCK()](/reference/sharpmush-help/atrlock-function/#atrlock)
- [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes)

</nav>

