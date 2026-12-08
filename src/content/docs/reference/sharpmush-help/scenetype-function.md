---
title: "scenetype()"
description: "SharpMUSH documentation for scenetype()"
sidebar:
  hidden: true
---

## scenetype()

`scenetype([<key>[, <field>]])`

With no key, the keys of the pose types, separated by spaces, lowest `order` first and then by key. An attribute that does not read as a type is left out; `@scene/types` says why.

With a key, one field of that pose type; `label` when no field is given. The others are `presentation`, `tone`, `icon`, `hidden` and `order`. `hidden` lists where a reader who has not chosen starts with the type hidden: `reading`, `playing`, both (`reading playing`), or nothing. A key the game does not define is `#-1 NO SUCH POSE TYPE`, and any other field is `#-1 UNKNOWN TYPE FIELD`.

```sharp
> think scenetype()
```

Output: ic ooc narration

```sharp
> think scenetype(ooc, hidden)
```

Output: reading

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene type functions](/reference/sharpmush-help/scene-type-functions/#scene-type-and-detail-functions)

</nav>

