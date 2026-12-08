---
title: "motd()"
description: "SharpMUSH documentation for motd()"
sidebar:
  hidden: true
---

## motd()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`motd()`<br>
`wizmotd()`<br>
`downmotd()`<br>
`fullmotd()`

  These functions return the Message of the Day that [@motd](/reference/sharpmush-help/motd-command/#motd) set, one function per `<type>`: motd() the connect MotD, wizmotd() the wizard one, downmotd() the one shown when logins are disabled, and fullmotd() the one shown when every connection is in use. A MotD that has not been set returns the empty string.

  motd() is readable by anyone, since every player sees the connect MotD on the way in. The other three are Wizard-only and return `#-1 PERMISSION DENIED` to anyone else, matching who [@motd/list](/reference/sharpmush-help/motd-command/#types-of-motd) shows them to.

  These are SharpMUSH functions; PennMUSH exposes the same text only through [@motd](/reference/sharpmush-help/motd-command/#motd).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@motd](/reference/sharpmush-help/motd-command/#motd)
- [POLL()](/reference/sharpmush-help/poll-function/#poll)
- [@poll](/reference/sharpmush-help/poll-command/#poll)

</nav>

