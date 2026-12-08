---
title: "@wall"
description: "SharpMUSH documentation for @wall"
sidebar:
  hidden: true
---

## @wall

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@wall[/emit][/noeval][/pose][/admin|/wizard] <message>`<br>
`@rwall[/emit][/noeval] <message>`<br>
`@wizwall[/emit][/noeval] <message>`

@wall sends `<message>` to all connected players. @rwall only sends the message to connected wizards and royalty, and @wizwall is seen only be wizards.

`<message>` can be prefixed with : or ; to pose or semi-pose it, respectively, or the `/emit` switch can be given to emit the message. If `<message>` begins with a " and the chat_strip_quote option is on, the " will be stripped.

The message is prefixed with the value of the wall_prefix, rwall_prefix or wizwall_prefix options, depending on the command used.

TinyMUX's `@wall/admin` is @rwall, and `@wall/wizard` is @wizwall. `@wall/pose` puts your name before the message.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@wall](/reference/sharpmush-help/wall-command/#wall)

</nav>

