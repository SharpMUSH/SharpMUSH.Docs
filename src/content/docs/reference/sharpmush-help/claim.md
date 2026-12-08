---
title: "claim"
description: "SharpMUSH documentation for claim"
sidebar:
  hidden: true
---

## claim

<p class="help-since">Since SharpMUSH 0.9.0</p>

`claim <character> <password>`

Links a character you already have to the account you are logged in to: one made by staff with [@pcreate](/reference/sharpmush-help/pcreate-command/#pcreate), or brought over from a PennMUSH database. The character's own password proves it is yours; for a character on another account of yours, that account's password moves it over. The last word is the password, so a name with spaces needs no quotes. Then [play](/reference/sharpmush-help/play/#play) connects to it. Only works in account mode, which [login](/reference/sharpmush-help/login/#login) and [register](/reference/sharpmush-help/register/#register) put you in.

A character with no password cannot be claimed; staff can link it for you. Once you are playing, [@account](/reference/sharpmush-help/account-command/#account) `/claim` does the same in the game, and the portal does it from Account, Claim an existing character. See [accounts claiming](/reference/sharpmush-help/accounts/#claiming-a-character-you-already-have).

This is a SharpMUSH command; PennMUSH has no account layer.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [accounts](/reference/sharpmush-help/accounts/#accounts)
- [login](/reference/sharpmush-help/login/#login)
- [play](/reference/sharpmush-help/play/#play)
- [create](/reference/sharpmush-help/create/#create)

</nav>

