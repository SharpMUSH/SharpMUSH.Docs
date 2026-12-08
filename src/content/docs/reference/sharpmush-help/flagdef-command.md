---
title: "@flagdef"
description: "SharpMUSH documentation for @flagdef"
---

<!-- help-article
{
  "corpus": "help",
  "id": "flagdef-command",
  "lookup": "@flagdef",
  "since": "1.0.0",
  "aliases": [
    "@rhost_flagdef"
  ],
  "sections": []
}
-->
## @flagdef

<p class="help-since">Since SharpMUSH 1.0.0</p>


`@flagdef[/list] [<pattern>]`<br>
`@flagdef/set <flag>=<permissions>`<br>
`@flagdef/unset <flag>=<permissions>`<br>
`@flagdef/see <flag>=<permissions>`

@flagdef is [@toggledef](/reference/sharpmush-help/toggledef-command/#toggledef) for flags: it lists flags matching `<pattern>` with their letters and who may set and clear them, and changes who may set, clear or see one, with @toggledef's permission words. `<flag>` is a full name or alias, or a RhostMUSH name for one SharpMUSH flag. System flags cannot be changed. Unlike RhostMUSH, `/index` lists as `/list` does, and `/see` shows as `mdark` among the set permissions. `/type` and `/letter` are refused: use [@flag](/reference/sharpmush-help/flag-command/#flag). You need the config.admin permission.

Under the RhostMUSH dialect (see [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config)) this is @flagdef; everywhere it is @rhost_flagdef.

```sharp
> @flagdef/set SNUFFED=wiz
@flagdef: SNUFFED updated.
> @flagdef/unset SNUFFED=arch
@flagdef: SNUFFED updated.
> @flagdef SNUFFED
SNUFFED() set: wizard unset: royalty
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@flag](/reference/sharpmush-help/flag-command/#flag)
- [@toggledef](/reference/sharpmush-help/toggledef-command/#toggledef)

</nav>

