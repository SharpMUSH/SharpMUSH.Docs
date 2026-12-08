---
title: "Garbage"
description: "SharpMUSH documentation for Garbage"
sidebar:
  hidden: true
---

## Garbage
  SharpMUSH keeps no garbage objects. A destroyed object waits on the recover list under its own number (see [@recover](/reference/sharpmush-help/recover-command/#recover)); once its entry expires or is purged, the number is free. `@stats`, `lstats()` and `hastype(#<n>, GARBAGE)` count free numbers as garbage.

  A new object takes the free number that has waited longest, once it is due, and otherwise the next unused one. A number freed early with `@purge` is due when its entry would have expired; one the configuration names, such as the master room, is never taken unasked. A creator with the Pick_DBRefs `@power` can ask for any free number. A reused number gets a new creation time, so its objid differs. `@recover/free` lists the free numbers.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@destroy](/reference/sharpmush-help/destroy-command/#destroy)
- [@recover](/reference/sharpmush-help/recover-command/#recover)
- [@stats](/reference/sharpmush-help/stats-command/#stats)

</nav>

