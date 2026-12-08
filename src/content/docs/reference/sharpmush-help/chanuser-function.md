---
title: "chanuser()"
description: "SharpMUSH documentation for chanuser()"
sidebar:
  hidden: true
---

## chanuser()

`chanuser(<channel>, <object>, <field>)`<br>
`chanusers(<channel>[, <delimiter>[, <field>[, <offset>[, <limit>]]]])`

TinyMUX's. **chanuser()** gives one of *\<object\>*'s settings on *\<channel\>*; **chanusers()** lists the members' dbrefs, or one setting of each, and may skip the first *\<offset\>* and stop after *\<limit\>*. The settings:

- `title`, and `alias`: the `addcom` alias.
- `status`: `Off` when the member is gagging the channel, else `On`.
- `gagjoin`: 1 when the member is muted (does not hear joins and leaves).
- `flags`: `O` for gagging, `G` for muted. `comtitles`: always 1.
- `name`: chanusers() only.

chanuser() answers about you, or anyone if you are on the channel or a wizard, and an alias only for objects you control. chanusers() gives aliases to wizards only.

```sharp
> think chanusers(Public,|,status)
On|Off
> think chanuser(Public,me,title)
Herald
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

