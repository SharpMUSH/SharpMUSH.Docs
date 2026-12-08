---
title: "&"
description: "SharpMUSH documentation for &"
sidebar:
  hidden: true
---

## &

<p class="help-since">Since SharpMUSH 0.9.0</p>

`&<attribute> <object>[=<value>]`

Sets `<attribute>` on `<object>` to `<value>`, and clears it when `<value>` is omitted. It is the short form of `@set <object>=<attribute>:<value>`, and the form almost all softcode uses.

The attribute name is evaluated before the attribute is set, so `&hdr_%q1 me=...` stores into whatever `%q1` holds. The value is NOT evaluated: what you type is what is stored, and braces around it are kept, so `&cmd me={think [add(1,2)]}` stores the code rather than the number 3.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@set](/reference/sharpmush-help/set-command/#set)
- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [~](/reference/sharpmush-help/tilde/)

</nav>

