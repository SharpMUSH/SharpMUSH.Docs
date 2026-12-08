---
title: "uptime()"
description: "SharpMUSH documentation for uptime()"
sidebar:
  hidden: true
---

## uptime()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`UPTIME([<type>[, <precision>]])`

  This function returns the time, as a number of seconds, that something happend (or will happen). Exactly what is returned depends on the given `<type>`, which should be one of:

    upsince   - The time the MUSH was started. This is the default.<br>
    reboot    - The time the MUSH was last rebooted.<br>
    save      - Always -1: SharpMUSH has no scheduled save.<br>
    nextsave  - Always -1.<br>
    dbck      - Always -1: SharpMUSH has no scheduled dbck.<br>
    purge     - The time of the next automatic purge.<br>
    warnings  - The time of the next automatic warnings check, or -1 if automated warnings are disabled.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@uptime](/reference/sharpmush-help/uptime-command/#uptime)
- [SECS()](/reference/sharpmush-help/secs-function/#secs)
- [CONVSECS()](/reference/sharpmush-help/convsecs-function/#convsecs)
- [time()](/reference/sharpmush-help/time-function/#time)
- [STARTTIME()](/reference/sharpmush-help/starttime-function/#starttime)
- [RESTARTS()](/reference/sharpmush-help/restarts-function/#restarts)
- [@dbck](/reference/sharpmush-help/dbck-command/#dbck)
- [@purge](/reference/sharpmush-help/purge-command/#purge)
- [@warnings](/reference/sharpmush-help/warnings-command/#warnings)
- [@config](/reference/sharpmush-help/config-command/#config)
- [@dump](/reference/sharpmush-help/dump-command/#dump)
- [@shutdown](/reference/sharpmush-help/shutdown-command/#shutdown)

</nav>

