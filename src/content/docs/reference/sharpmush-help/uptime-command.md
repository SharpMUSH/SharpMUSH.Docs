---
title: "@uptime"
description: "SharpMUSH documentation for @uptime"
---

<!-- help-article
{
  "corpus": "help",
  "id": "uptime-command",
  "lookup": "@uptime",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {
      "id": "process-statistics",
      "heading": "Process statistics",
      "lookup": "@uptime process statistics"
    }
  ],
  "redirects": {
    "@uptime2": "@uptime process statistics"
  }
}
-->
## @uptime

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@uptime[/mortal]`

Reports the server start time, last reboot, total reboot count, current time, time until the next purge and warning runs, and SharpMUSH uptime. Wizards also receive the process statistics below, unless they use `/mortal`.

`@uptime` outputs the time the game started, in seconds, as `uptime()` returns it.

### Process statistics

Wizard output includes the process ID, current and peak working-set memory, and current and peak paged memory. These figures come from the server's .NET process information and depend on the host operating system. They describe the SharpMUSH process; they are not the host machine's shell uptime or a database-dump countdown.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@stats](/reference/sharpmush-help/stats-command/#stats)
- [@list](/reference/sharpmush-help/list-command/#list)
- [UPTIME()](/reference/sharpmush-help/uptime-function/#uptime)

</nav>

