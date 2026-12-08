---
title: "soundlike()"
description: "SharpMUSH documentation for soundlike()"
sidebar:
  hidden: true
---

## soundlike()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`soundslike(<word>, <word>[, <hash type>])`<br>
`soundlike(<word>, <word>[, <hash type>])`

  The soundslike function returns 1 if the two words have the same hash code (see [soundex()](/reference/sharpmush-help/soundex-function/#soundex) for information), which means, in general, if they sound alike. The hash type can be 'soundex' (Default) or 'phone' for a different algorithm that might give better results with some words.

  Examples:
```sharp
think soundslike(robin,robbyn)
1
think soundslike(robin,roebuck, phone)
0
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [soundex()](/reference/sharpmush-help/soundex-function/#soundex)

</nav>

