---
title: "edit()"
description: "SharpMUSH documentation for edit()"
sidebar:
  hidden: true
---

## edit()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`edit(<string>, <search>, <replace>[, ... , <searchN>, <replaceN>])`

  For each given `<search>` and `<replace>` pair, edit() replaces all occurrences of `<search>` in `<string>` with the corresponding `<replace>`.

  If `<search>` is a caret (^), `<replace>` is prepended.<br>
  If `<search>` is a dollar sign ($), `<replace>` is appended.<br>
  If `<search>` is an empty string, `<replace>` is inserted between every character, and before the first and after the last.<br>
  If `<replace>` is an empty string, `<search>` is deleted from the string.

  Example:
```sharp
say edit(this is a test,^,I think%b,$,.,a test,an exam)
You say, "I think this is an exam."
```

  edit() can not replace a literal single ^ or $. Use regedit() for that.

  With the `rhost_edit` option on, edit() takes RhostMUSH's form, `edit(<string>, <search>, <replace>[, <first only>[, <ansi mode>]])`: a fourth argument starting with a nonzero number replaces only the first match, and the fifth is accepted and ignored. This form comes from RhostMUSH; see [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@edit](/reference/sharpmush-help/edit-command/#edit)
- [REGEDIT()](/reference/sharpmush-help/regedit-function/#regedit)
- [LEDIT()](/reference/sharpmush-help/ledit-function/#ledit)
- [REGEDITALLI()](/reference/sharpmush-help/regedit-function/#regedit)

</nav>

