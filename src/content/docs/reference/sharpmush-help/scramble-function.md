---
title: "scramble()"
description: "SharpMUSH documentation for scramble()"
sidebar:
  hidden: true
---

## scramble()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`scramble(<string>)`

  This function scrambles a string, returning a random permutation of its characters. Note that this function does not pay any attention to spaces or other special characters; it will scramble these characters just like normal characters.

  Example:
```sharp
say scramble(abcdef)
You say, "cfaedb"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SHUFFLE()](/reference/sharpmush-help/shuffle-function/#shuffle)

</nav>

