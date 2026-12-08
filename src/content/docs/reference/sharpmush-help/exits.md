---
title: "Exits"
description: "SharpMUSH documentation for Exits"
sidebar:
  hidden: true
---

## Exits
  Exits are created with `@open`. They link rooms together, and can be used by players and things to move from one room to another with the GOTO command. Exits cannot move (though they can be `@teleported` to another room). They can have multiple aliases in their `@alias`. They are NOT checked for `$-commands` or ^-listens. Exits can have variable destinations; see [@destination](/reference/sharpmush-help/destination-command/#destination) for more information.

  You can change the destination of an exit with the `@link` command. `home()` returns the source room of an exit, and `loc()` returns its destination.

  Setting an exit CLOUDY and/or TRANSPARENT causes its destination's description and/or contents to be shown after the exit's description when looked at.

  Sound is propagated through exits which are set AUDIBLE, as long as their source room (home) is also set AUDIBLE.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TYPES OF OBJECTS](/reference/sharpmush-help/types-of-objects/#types-of-objects)
- [TYPE()](/reference/sharpmush-help/type-function/#type)
- [HASTYPE()](/reference/sharpmush-help/hastype-function/#hastype)
- [@open](/reference/sharpmush-help/open-command/#open)
- [@link](/reference/sharpmush-help/link-command/#link)
- [@destination](/reference/sharpmush-help/destination-command/#destination)
- [AUDIBLE](/reference/sharpmush-help/audible/#audible)
- [Variable Exits](/reference/sharpmush-help/destination-command/#destination)

</nav>

