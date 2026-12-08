---
title: "@newpassword"
description: "SharpMUSH documentation for @newpassword"
sidebar:
  hidden: true
---

## @newpassword

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@newpassword <player>=<password>`<br>
`@newpassword/generate <player>`

This wizard-only command changes `<player>`'s password. If `<player>` is connected, she will be informed that the password was changed and who by, but not what it was changed to.

The `<player>` argument is evaluated, but the `<password>` argument is not when the command is entered directly from a client.

If the `/generate` switch is given, a new, random password is generated automatically, and shown to the enactor (but not to `<player>`).<br>
The `<password>` must not contain whitespace, unprintable characters, or '='.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@password](/reference/sharpmush-help/password-command/#password)
- [CHECKPASS()](/reference/sharpmush-help/checkpass-function/#checkpass)
- [@account](/reference/sharpmush-help/account-command/#account)

</nav>

