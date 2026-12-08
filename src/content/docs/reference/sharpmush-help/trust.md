---
title: "TRUST"
description: "SharpMUSH documentation for TRUST"
sidebar:
  hidden: true
---

## TRUST

**Flag: TRUST (all types)**

The flag is aliased to INHERIT.

A TRUST object controls its owner and everything its owner owns. Every object of a TRUST player is treated the same way. An object without TRUST controls only those of its owner's objects that are not players, not TRUST, and not owned by a TRUST player, so TRUST also protects an object from its owner's other objects.

The owner can set or clear TRUST, as can a wizard. `@chown` and `@chzone` clear it unless /preserve is given.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MISTRUST](/reference/sharpmush-help/mistrust/#mistrust)
- [@chown](/reference/sharpmush-help/chown-command/#chown)
- [@chzone](/reference/sharpmush-help/chzone-command/#chzone)

</nav>

