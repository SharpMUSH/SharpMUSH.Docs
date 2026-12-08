---
title: "chaninfo()"
description: "SharpMUSH documentation for chaninfo()"
sidebar:
  hidden: true
---

## chaninfo()

`chaninfo(<channel>, <field>)`

TinyMUX's. One fact about *\<channel\>*:

- `name`, `header`, `owner`, `desc`, `buffer`, `users` (members) and `msgs` (lines in the buffer).
- `type`: TinyMUX's number for the channel: 7 when players may join, 112 when objects may, 256 when it is not Quiet, 512 when it has no see lock, added together. `flags`: `P` for no see lock, `L` for not Quiet.
- `canjoin`, `cantransmit`, `canreceive`: 1 when you may join, speak, or see it.
- `charge`: always 0; speaking costs nothing. `object`: the mogrifier, for wizards only.

Another field answers `#-1 INVALID FIELD`, and a channel you cannot see `#-1 CHANNEL NOT FOUND`.

```sharp
> think [chaninfo(Public,type)] [chaninfo(Public,flags)]
775 PL
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

