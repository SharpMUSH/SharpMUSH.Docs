---
title: "NO_COMMAND"
description: "SharpMUSH documentation for NO_COMMAND"
sidebar:
  hidden: true
---

## NO_COMMAND

**Flag: NO_COMMAND (all types)**

The NO_COMMAND flag disables the checking of `$`-commands on an object. The server runs faster when fewer objects are checked for `$`-commands; thus, any object which does not have `$`-commands on it should be set NO_COMMAND. The flag has no effect on exits, which are never checked for `$`-commands.

Players, rooms and things are set NO_COMMAND at creation. The defaults are the `player_flags`, `room_flags` and `thing_flags` config options.

There is also a NO_COMMAND attribute flag, which disables `$`-command AND `^`-listen checking for a single attribute. See [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags)
- [@config](/reference/sharpmush-help/config-command/#config)
- [@set](/reference/sharpmush-help/set-command/#set)
- [@config flags](/reference/sharpmush-help/config-flags-command/#config-flags)

</nav>

