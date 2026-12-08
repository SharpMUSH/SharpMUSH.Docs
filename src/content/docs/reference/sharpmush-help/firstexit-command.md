---
title: "@firstexit"
description: "SharpMUSH documentation for @firstexit"
sidebar:
  hidden: true
---

## @firstexit

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@firstexit <exit1>[, ... , <exitN>]`

Normally, exits appear in a room's Obvious exits list in the order they were created, most recent first. You can use this command to rearrange them. @firstexit moves each exit, in the order given, to the top of the Obvious exits list for its source room. You must control the room.

### Example
```sharp
> @dig/teleport Test Room
> @open Two
> @open Three
> @open One
> look
Test Room(#3Rn)
Obvious exits:
One, Three, and Two
> @firstexit two, one
> look
Test Room(#3Rn)
Obvious exits:
One, Two, and Three
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [EXITS](/reference/sharpmush-help/exits/#exits)
- [@open](/reference/sharpmush-help/open-command/#open)
- [@link](/reference/sharpmush-help/link-command/#link)

</nav>

