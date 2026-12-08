---
title: "@wait"
description: "SharpMUSH documentation for @wait"
---

<!-- help-article
{
  "corpus": "help",
  "id": "wait-command",
  "lookup": "@wait",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {
      "id": "named-semaphores",
      "heading": "Named semaphores",
      "lookup": "@wait named semaphores"
    },
    {
      "id": "retiming-queued-jobs",
      "heading": "Retiming queued jobs",
      "lookup": "@wait retiming queued jobs"
    }
  ],
  "redirects": {
    "@wait2": "@wait named semaphores",
    "@wait3": "@wait retiming queued jobs"
  }
}
-->
## @wait

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@wait[/until] <time>=<command_list>`<br>
`@wait <object>=<command_list>`<br>
`@wait[/until] <object>/<time>=<command_list>`

The basic form of this command puts the command list (a semicolon-separated list of commands) into the wait queue to execute in `<time>` seconds. If the `/until` switch is given, the time is taken to be an absolute value in seconds, not an offset.

The second form sets up a semaphore wait on `<object>`. The enactor will execute `<command_list>` when `<object>` is @notified.

The third form combines the first two: the enactor will execute `<command_list>` when `<object>` is @notified or when `<time>` passes, whichever happens first.

More forms that support semaphores on arbitrary attributes are described in [@wait named semaphores](/reference/sharpmush-help/wait-command/#named-semaphores).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [semaphores](/reference/sharpmush-help/semaphores/#semaphores)
- [@drain](/reference/sharpmush-help/drain-command/#drain)
- [@notify](/reference/sharpmush-help/notify-command/#notify)
- [@halt](/reference/sharpmush-help/halt-command/#halt)
- [@ps](/reference/sharpmush-help/ps-command/#ps)
- [GETPIDS()](/reference/sharpmush-help/getpids-function/#getpids)

</nav>


### Named semaphores

Normally, a semaphore wait depends on the SEMAPHORE attribute of the object in question. However, it is useful to be able to use other attributes as semaphores, so one object can be used as the blocker for multiple different things at once. Possible attribute names aren't completely arbitrary. See 'HELP semaphores named semaphore attributes' for details.

The syntax for these are:

`@wait <object>/<attribute>=<command list>`<br>
`@wait[/until] <object>/<attribute>/<time>=<command list>`

You cannot do a non-timed semaphore on an attribute with a numeric name, as that is taken as a timeout instead.

### Retiming queued jobs

`@wait/pid <pid>=<seconds>`<br>
`@wait/pid <pid>=[+-]<adjustment>`<br>
`@wait/pid/until <pid>=<time>`

The `/pid` switch can be used to alter the timeout of entries in the wait and semaphore queues. You can set a new wait time, increase or decrease the current time, or set a new absolute time in seconds.

You must control the object doing the wait, or have the halt @power.
