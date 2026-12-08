---
title: "SIDEFX"
description: "SharpMUSH documentation for SIDEFX"
sidebar:
  hidden: true
---

## SIDEFX

**Flag: SIDEFX (all types)**

This flag matters only when the `sidefx_flag` option is on. Then a side-effect function, one that changes the game rather than only answering (pemit(), set(), attrib_set(), create(), name() with a new name and the like), works only for an object that has SIDEFX or holds the `softcode.sidefx` permission, which the wizard role allows. Anything else gets `#-1 FUNCTION DISABLED`, the same answer as when side effects are turned off for everyone. Reading forms, such as name() with one argument, are never affected.

Anyone may set SIDEFX on an object they control. With the option off, which is the default, the flag does nothing.

The flag and the option come from RhostMUSH.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config)
- [roles](/reference/sharpmush-help/roles/#roles)

</nav>

