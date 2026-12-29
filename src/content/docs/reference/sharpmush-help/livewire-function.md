---
title: "livewire()"
description: "SharpMUSH documentation for livewire()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "livewire-function",
  "lookup": "livewire()",
  "since": "0.9.0",
  "aliases": [],
  "sections": []
}
-->
## livewire()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`livewire(<kind>[, <object>[, <owner too>]])`

With `<kind>` `funceval`, returns the game's function invocation limit, then the limit and override [@livewire](/reference/sharpmush-help/livewire-command/#livewire) gave `<object>`. With `<owner too>` true, the owner's limit and override follow. You must control `<object>`. An empty `<kind>` lists the kinds it knows.

```sharp
> think livewire(funceval, #21)
100000 200000 1
> think livewire(funceval, #21, 1)
100000 200000 1 0 0
```

Output: the game allows 100000 calls, `#21` 200000 with the override on, and its owner has no limit of its own.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@livewire](/reference/sharpmush-help/livewire-command/#livewire)

</nav>

