---
title: "@chown"
description: "SharpMUSH documentation for @chown"
sidebar:
  hidden: true
---

## @chown

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@chown[/preserve] <object>=<player>`<br>
`@chown <object>/<attribute>=<player>`

Changes the ownership of `<object>` to `<player>`. You can chown things, rooms or exits. Players can't be @chown'd - they always own themselves. To chown a thing, you have to be carrying it. If you do not own an object, you can only chown it if it has the CHOWN_OK flag and you pass its @lock/chown. If you're not a Wizard, you can only @chown objects to yourself or a Zone Master whose zone-lock you pass.

Normally, @chown'ing an object clears privileged flags and powers, and sets the object halt. Wizards can use `@chown/preserve` to avoid this. Doing this to an active object with queued commands is not recommended, and may have strange and insecure effects.

`@chown <object>/<attribute>=<player>` changes the owner of that attribute instead, the same as [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown).

### Examples
```sharp
> @chown here=me (for a room)
> @chown box=Soundwave (for a thing)
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CHOWN_OK](/reference/sharpmush-help/chown_ok/#chown_ok)
- [zone masters](/reference/sharpmush-help/zone-masters/#zone-masters)
- [@chownall](/reference/sharpmush-help/chownall-command/#chownall)
- [OWNER()](/reference/sharpmush-help/owner-function/#owner)
- [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [@attrchown](/reference/sharpmush-help/atrchown-command/#atrchown)

</nav>

