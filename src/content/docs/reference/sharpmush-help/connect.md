---
title: "connect"
description: "SharpMUSH documentation for connect"
sidebar:
  hidden: true
---

## connect

<p class="help-since">Since SharpMUSH 0.9.0</p>

`connect <player> [<password>]`<br>
`connect "<player with spaces>" [<password>]`<br>
`connect guest`

Connects you to a character from the login screen. Quote a name that contains spaces, and quote the name when the password contains spaces. A character with no password takes no password argument, and `connect guest` takes the next free guest character if the game offers them.

The password is the character's own or that of the account the character is linked to, so a character made on the web portal without a password of its own connects with its account's password. A password staff set for you to change opens no character until you change it on the portal.

See [cd](/reference/sharpmush-help/cd/#cd), [ch](/reference/sharpmush-help/cd/#cd) and [cv](/reference/sharpmush-help/cd/#cd) to connect dark, hidden or visible.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [QUIT](/reference/sharpmush-help/quit/#quit)
- [login](/reference/sharpmush-help/login/#login)
- [register](/reference/sharpmush-help/register/#register)
- [who](/reference/sharpmush-help/who/#who)
- [play](/reference/sharpmush-help/play/#play)
- [version](/reference/sharpmush-help/version/#version)

</nav>

