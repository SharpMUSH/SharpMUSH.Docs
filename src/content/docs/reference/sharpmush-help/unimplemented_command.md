---
title: "UNIMPLEMENTED_COMMAND"
description: "SharpMUSH documentation for UNIMPLEMENTED_COMMAND"
sidebar:
  hidden: true
---

## UNIMPLEMENTED_COMMAND

<p class="help-since">Since SharpMUSH 0.9.0</p>

This command shows the message "This command has not been implemented." It can be typed directly and @hooked like any other command.

A command added with @command/add and not @hooked shows the same message, but it does so itself: it does not run UNIMPLEMENTED_COMMAND, so a hook on UNIMPLEMENTED_COMMAND does not change it. To change what an added command does, @hook the added command. This differs from PennMUSH; see [compatibility commands](/reference/sharpmush-help/compatibility-commands/#compatibility-commands).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HUH_COMMAND](/reference/sharpmush-help/huh_command/#huh_command)
- [WARN_ON_MISSING](/reference/sharpmush-help/warn_on_missing/#warn_on_missing)
- [@command](/reference/sharpmush-help/command/#command)
- [@hook](/reference/sharpmush-help/hook/#hook)

</nav>

