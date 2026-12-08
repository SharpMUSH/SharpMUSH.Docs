---
title: "SAFE"
description: "SharpMUSH documentation for SAFE"
sidebar:
  hidden: true
---

## SAFE

**Flag: SAFE (all types)**

A SAFE object cannot be destroyed with a plain `@destroy`; `@nuke` is needed. When the really_safe option is on, which is the default, even `@nuke` is refused until the flag is cleared. `@wipe` and `wipe()` refuse a SAFE object too. DESTROY_OK takes precedence over SAFE.

Anyone who controls the object can clear SAFE.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)
- [DESTROY_OK](/reference/sharpmush-help/destroy_ok/#destroy_ok)

</nav>

