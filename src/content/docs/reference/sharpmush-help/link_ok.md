---
title: "LINK_OK"
description: "SharpMUSH documentation for LINK_OK"
sidebar:
  hidden: true
---

## LINK_OK

**Flag: LINK_OK (rooms, things)**

If a room is set LINK_OK, anyone who passes its `@lock/link` can link exits to it, but not from it. A thing set LINK_OK takes exits too when the `link_to_object` @config option is on.

Anyone who passes a LINK_OK object's `@lock/parent` can `@parent` an object to it.

LINK_OK does not let others make it their home; that is ABODE.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@link](/reference/sharpmush-help/link-command/#link)
- [@parent](/reference/sharpmush-help/parent-command/#parent)
- [ABODE](/reference/sharpmush-help/abode/#abode)
- [JUMP_OK](/reference/sharpmush-help/jump_ok/#jump_ok)
- [OPEN_OK](/reference/sharpmush-help/open_ok/#open_ok)

</nav>

