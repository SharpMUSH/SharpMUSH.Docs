---
title: "@moniker"
description: "SharpMUSH documentation for @moniker"
sidebar:
  hidden: true
---

## @moniker

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@moniker <object>[=<moniker>]`

This command sets or clears the "moniker" for `<object>`. A moniker is an ansi template, to show the object's name in color. Exactly where this color is displayed depends on the "monikers" @config option; see [monikers](/reference/sharpmush-help/monikers/#monikers) for more information.

`<moniker>` can contain any text - it will be ignored, and only the ansi colors will be taken into account. If `<object>`'s name is longer than `<moniker>`, the last color will be used for the remaining letters.

### Examples
Display your name in highligted red
```sharp
> @moniker me=ansi(hr,-)
```

Show the first letter in orange, and the rest with no color
```sharp
> @moniker me=ansi(+orange,-)[ansi(n,-)]
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [monikers](/reference/sharpmush-help/monikers/#monikers)
- [MONIKER()](/reference/sharpmush-help/moniker-function/#moniker)
- [ansi()](/reference/sharpmush-help/ansi-function/#ansi)
- [@nameformat](/reference/sharpmush-help/nameformat-command/#nameformat)
- [@nameaccent](/reference/sharpmush-help/nameaccent-command/#nameaccent)
- [CNAME()](/reference/sharpmush-help/moniker-function/#moniker)
- [MONIKER](/reference/sharpmush-help/moniker/#moniker)

</nav>

