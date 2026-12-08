---
title: "mwho()"
description: "SharpMUSH documentation for mwho()"
sidebar:
  hidden: true
---

## mwho()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`mwho()`<br>
`mwhoid()`

  mwho() returns a list of the dbref numbers for all current-connected, non-hidden players. It's exactly the same as lwho() used by a mortal, and is suitable for use on privileged global objects who need an unprivileged who-list. In some cases, lwho(`<viewer>`) may be preferable to mwho(), as it includes hidden players for `<viewer>`s who can see them.

  mwhoid() returns a list of objids instead.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LWHO()](/reference/sharpmush-help/lwho-function/#lwho)
- [NMWHO()](/reference/sharpmush-help/nmwho-function/#nmwho)

</nav>

