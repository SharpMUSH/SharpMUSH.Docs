---
title: "WARN_ON_MISSING"
description: "SharpMUSH documentation for WARN_ON_MISSING"
sidebar:
  hidden: true
---

## WARN_ON_MISSING

<p class="help-since">Since SharpMUSH 0.9.0</p>

This internal command is run when someone attempts to run a command which starts with a function, for example:
```sharp
&test me=$test: [emit(test)]
```
By default it sends the owner of the offending object a message, so they can fix the code to use a command instead of a function, and the command line is not run. The command is disabled in a new game; enable it with `@command/enable warn_on_missing` (or the `restrict_command` configuration). It can be @hooked to set custom behaviour.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HUH_COMMAND](/reference/sharpmush-help/huh_command/#huh_command)
- [UNIMPLEMENTED_COMMAND](/reference/sharpmush-help/unimplemented_command/#unimplemented_command)

</nav>

