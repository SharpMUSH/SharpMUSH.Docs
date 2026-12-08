---
title: "NOACCENTS"
description: "SharpMUSH documentation for NOACCENTS"
sidebar:
  hidden: true
---

## NOACCENTS

**Flag: NOACCENTS (players)**

A NOACCENTS player is sent plain ASCII on every telnet connection, with each accented letter sent as the plain letter it is based on. It does what `@sockset stripaccents=yes` does to one connection. The portal's terminal shows text as written. Clearing the flag goes back to what each connection negotiated.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@sockset](/reference/sharpmush-help/sockset-command/#sockset)
- [accent()](/reference/sharpmush-help/accent-function/#accent)

</nav>

