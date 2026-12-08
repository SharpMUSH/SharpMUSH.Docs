---
title: "@hide"
description: "SharpMUSH documentation for @hide"
sidebar:
  hidden: true
---

## @hide

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@hide[/<switch>] <descriptor>`<br>
`@hide[/<switch>] [<player>]`

This command allows players to hide their online status. Hidden connections don't show up on WHO, in lwho(), etc, when used by players without see_all.

The first form of this command affects the single connection specified by *\<descriptor\>* (as returned by ports(), or shown on the admin WHO). The second affects all connections for the given *\<player\>*, or the enactor if no *\<player\>* is given. You must be a Wizard, Royalty, or have the Hide @power to affect your own connections; only Wizards can affect other players' connections.

The `/on` and `/yes` switches hide connections, while `/off` and `/no` unhide connections. If no switch is given, the command acts as a toggle: for a single descriptor, the hide status is reversed. For a player, if all their connections are hidden, they will be unhidden. If any are unhidden, they will all be hidden.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HIDDEN()](/reference/sharpmush-help/hidden-function/#hidden)
- [who](/reference/sharpmush-help/who/#who)
- [LWHO()](/reference/sharpmush-help/lwho-function/#lwho)
- [LPORTS()](/reference/sharpmush-help/lports-function/#lports)
- [PORTS()](/reference/sharpmush-help/lports-function/#lports)
- [CLOAK()](/reference/sharpmush-help/cloak-function/#cloak)
- [cv](/reference/sharpmush-help/cd/#cd)
- [DARK](/reference/sharpmush-help/dark/#dark)

</nav>

