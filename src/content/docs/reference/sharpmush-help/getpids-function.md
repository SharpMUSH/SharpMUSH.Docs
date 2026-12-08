---
title: "getpids()"
description: "SharpMUSH documentation for getpids()"
sidebar:
  hidden: true
---

## getpids()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`getpids(<object>[/<attribute>])`

  Returns a space-separated list of semaphore queue process ids waiting on the given `<object>` and semaphore `<attribute>`. If `<attribute>` is not given, pids for all semaphores on the object are returned. You must control `<object>`, unless you are a Wizard or Royalty or have the See_Queue power.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@ps](/reference/sharpmush-help/ps-command/#ps)
- [@wait](/reference/sharpmush-help/wait-command/#wait)
- [LPIDS()](/reference/sharpmush-help/lpids-function/#lpids)
- [PIDINFO()](/reference/sharpmush-help/pidinfo-function/#pidinfo)
- [semaphores](/reference/sharpmush-help/semaphores/#semaphores)

</nav>

