---
title: "checkpass()"
description: "SharpMUSH documentation for checkpass()"
sidebar:
  hidden: true
---

## checkpass()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`checkpass(<player>, <string>)`

  Returns 1 if `<string>` matches `<player>`'s password, and 0 otherwise. If `<player>` has no password, this function always returns 0.

  This function needs the `players.moderate` permission (see [roles](/reference/sharpmush-help/roles/#roles)).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@password](/reference/sharpmush-help/password-command/#password)
- [@newpassword](/reference/sharpmush-help/newpassword-command/#newpassword)

</nav>

