---
title: "lwho()"
description: "SharpMUSH documentation for lwho()"
sidebar:
  hidden: true
---

## lwho()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lwho([<viewer>[, <status>]])`<br>
`lwhoid([<viewer>[, <status>]])`

  lwho() returns a list of the dbref numbers for all currently-connected players. When mortals use this function, the dbref numbers of hidden wizards or royalty do NOT appear on the dbref list.

  If a `<viewer>` is given, and used by a See_All object, lwho() returns the output of lwho() from `<viewer>`'s point of view.

  `<status>` can be used to include "#-1" dbrefs for unconnected ports, and must be one of "all", "online" (the default) or "offline". It is primarily useful when using a `<status>` with lports(), to make the dbrefs and ports match up. Only See_All players can see offline dbrefs.

  lwhoid() returns a list of objid's instead.

  With the `mux_arguments` @config option on, as after a TinyMUX import, lwho() with one argument is TinyMUX's: a true argument lists each connection as `#<dbref>:<descriptor>` for a See_All player, and a false one lists what lwho() does.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MWHO()](/reference/sharpmush-help/mwho-function/#mwho)
- [NMWHO()](/reference/sharpmush-help/nmwho-function/#nmwho)
- [XWHO()](/reference/sharpmush-help/xwho-function/#xwho)
- [LPORTS()](/reference/sharpmush-help/lports-function/#lports)

</nav>

