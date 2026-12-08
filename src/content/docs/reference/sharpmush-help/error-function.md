---
title: "error()"
description: "SharpMUSH documentation for error()"
sidebar:
  hidden: true
---

## error()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`error([<object>])`

  Returns the message a command that matches nothing gets. RhostMUSH softcode calls it to answer a player who may not use a command as if the command did not exist. `<object>` is accepted and changes nothing.

  Example:
```sharp
say error()
You say, "Huh?  (Type "help" for help.)"
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HUH_COMMAND](/reference/sharpmush-help/huh_command/#huh_command)

</nav>

