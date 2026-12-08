---
title: "Homes"
description: "SharpMUSH documentation for Homes"
sidebar:
  hidden: true
---

## Homes

<p class="help-since">Since SharpMUSH 0.9.0</p>

  Every thing or player has a home, which is usually the room where it was created. You can reset your home or the home of any object you own with the `@link` command: `@link [me | <object>]=<location>`. You must also control `<location>`, unless that location (room or thing) is set ABODE or LINK_OK.

  The 'home' command outputs the dbref of the room you arrive in (see [command output](/reference/sharpmush-help/command-output/#command-output)).

  When a player types 'home', she is sent back to the home room. When a thing with the STICKY flag set on it is dropped, it also goes to its home location. Note that if the FIXED flag is set on a player, she cannot use the 'home' command.

  You can create an exit that sends players home by doing:
```sharp
    > @link <exit name>=home
  You can set the drop-to in a room to home by doing:
    > @link <room dbref or "here">=home
```

  The home of an exit is its source (the room it's located in). You can change the home/source of an exit by `@teleporting` it to another room.

  The home of a room is its drop-to.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DROP-TOS](/reference/sharpmush-help/drop-tos/#drop-tos)
- [@link](/reference/sharpmush-help/link-command/#link)
- [STICKY](/reference/sharpmush-help/sticky/#sticky)
- [LINK_OK](/reference/sharpmush-help/link_ok/#link_ok)
- [FIXED](/reference/sharpmush-help/fixed/#fixed)
- [EXITS](/reference/sharpmush-help/exits/#exits)
- [HOME()](/reference/sharpmush-help/home-function/#home)
- [LOC()](/reference/sharpmush-help/loc-function/#loc)
- [MOVE()](/reference/sharpmush-help/move-function/#move)

</nav>

