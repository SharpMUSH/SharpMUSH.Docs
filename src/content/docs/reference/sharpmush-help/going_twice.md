---
title: "GOING_TWICE"
description: "SharpMUSH documentation for GOING_TWICE"
sidebar:
  hidden: true
---

## GOING_TWICE

**Flag: GOING_TWICE (all types)**

GOING_TWICE is used internally with GOING. The periodic purge sets it on an object that is still GOING, and frees an object that is both GOING and GOING_TWICE on its next pass. `@undestroy` clears both flags.

It cannot be set or cleared manually, and only God sees it.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)
- [GOING](/reference/sharpmush-help/going/#going)

</nav>

