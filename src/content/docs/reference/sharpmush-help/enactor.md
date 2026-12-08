---
title: "Enactor"
description: "SharpMUSH documentation for Enactor"
sidebar:
  hidden: true
---

## Enactor
  The enactor is the object which causes something to happen. This is an important concept in MUSH, because the way many commands work will depend on who enters the command (ie, who the enactor is). Note that while the enactor is the object which -caused- code/a command to run, it is not necessarily the object which is running the code (that's the executor). Any type of object can be an enactor.

  There are eight %-substitutions that involve the enactor:<br>
    %# = the enactor's dbref<br>
    %n = the enactor's name<br>
    %~ = the enactor's accented name<br>
    %k = the enactor's name, colored by their `@moniker` (if any)<br>
    %: = the enactor's unique identifier, like `objid(%#)`<br>
    %a, %o, %p, %s = pronoun substitutions, by default based on the enactor's `@sex`. See [GENDER](/reference/sharpmush-help/gender/#gender) for more information.

  If, for example, you have an `@osuccess` on an object that includes the %n subtitution, whenever someone picks up the object, that %n will evaluate to the name of the enactor (the person who typed 'get `<object>`' in this case).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [%!](/reference/sharpmush-help/executor/#executor)
- [%@](/reference/sharpmush-help/caller/#caller)
- [%](/reference/sharpmush-help/substitutions/#substitutions)
- [database](/reference/sharpmush-help/database/#database)

</nav>

