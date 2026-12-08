---
title: "VERBOSE"
description: "SharpMUSH documentation for VERBOSE"
sidebar:
  hidden: true
---

## VERBOSE

**Flag: VERBOSE (all types)**

When an object is set VERBOSE, each command it runs is shown to its owner, and to any dbrefs in its DEBUGFORWARDLIST, in the format:

```text
#<dbref>] <command>
```

A VERBOSE puppet also relays what it hears to its owner when they are in the same room.

VERBOSE can generate a lot of output, so set it only when needed, and clear it afterwards.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [debug](/reference/sharpmush-help/debug/#debug)
- [PUPPET](/reference/sharpmush-help/puppet/#puppet)
- [dbg](/reference/sharpmush-help/dbg-command/#dbg)

</nav>

