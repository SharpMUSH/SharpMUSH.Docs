---
title: "@log"
description: "SharpMUSH documentation for @log"
sidebar:
  hidden: true
---

## @log

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@log[/<switch>] <message>`<br>
`@log/recall/<switch> [<number>]`

This command writes `<message>` to the server log, tagged with the object executing the command. It needs the `server.operate` permission. The available switches are /check, /cmd, /conn, /err, /trace, and /wiz, specifying which log category to use. /cmd is default.

Adding the `/recall` switch displays the last `<number>` entries in that category: 100 if omitted, and at most 1000.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@logwipe](/reference/sharpmush-help/logwipe-command/#logwipe)

</nav>

