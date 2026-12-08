---
title: "DESTROY_OK"
description: "SharpMUSH documentation for DESTROY_OK"
sidebar:
  hidden: true
---

## DESTROY_OK

**Flag: DESTROY_OK (things)**

The DESTROY_OK flag allows anyone to `@destroy` it. This is good for "temporary" objects like "Can of Cola". If the object has an `@lock/destroy` set, a player who doesn't control the object must pass this lock in order to destroy it.

DESTROY_OK takes precedence over SAFE.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)
- [@lock/examine](/reference/sharpmush-help/lockcontrol-command/#lockcontrol)
- [SAFE](/reference/sharpmush-help/safe/#safe)

</nav>

