---
title: "teach"
description: "SharpMUSH documentation for teach"
sidebar:
  hidden: true
---

## teach

<p class="help-since">Since SharpMUSH 0.9.0</p>

`teach <command>`<br>
`teach/list <action list>`

The teach command shows its argument (unparsed) to others in your location, and then executes it as a command. If the `/list` switch is given, it will run an `<action list>` of commands in much the same way as @triggering an attribute. Otherwise, it executes a single `<command>`, exactly as if you'd entered `<command>` from your client. Useful for helping newbies and demonstrating commands.

`teach` outputs what the last command it ran output. See [command output](/reference/sharpmush-help/command-output/#command-output).

```sharp
> say To do a pose, use :<action>
You say, "To do a pose, use :<action>"
> teach :waves hello.
Javelin types --> :waves hello.
Javelin waves hello.
```

```sharp
> teach "[sort(c b a)]
Javelin types --> "[sort(c b a)]
Javelin says, "a b c"
```

```sharp
> teach/list @switch 1=1, say Third; say First; @break 1; say Second
Javelin types --> @switch 1=1, say Third; say First; @break 1; say Second
You say, "First"
You say, "Third"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@trigger](/reference/sharpmush-help/trigger-command/#trigger)
- [@include](/reference/sharpmush-help/include-command/#include)

</nav>

