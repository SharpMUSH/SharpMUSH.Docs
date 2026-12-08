---
title: "entrances()"
description: "SharpMUSH documentation for entrances()"
sidebar:
  hidden: true
---

## entrances()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`entrances([<object>[, <type>[, <begin>[, <end>]]]])`

  With no arguments, the entrances() function returns a list of all exits, things, players, and rooms linked to your location, like @entrances. You can specify an object other than your current location with `<object>`. You can limit the type of objects found by specifying one or more of the following for `<type>`:<br>
        a        all (default)<br>
        e        exits<br>
        t        things<br>
        p        players<br>
        r        rooms

  You can also limit the range of the dbrefs searched by giving `<begin>` and `<end>`. If you control `<object>`, or have the Search or See_All powers, all objects linked to `<object>` are returned. Otherwise, only objects you can examine will be included.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [lsearch()](/reference/sharpmush-help/lsearch-function/#lsearch)
- [@entrances](/reference/sharpmush-help/entrances-command/#entrances)

</nav>

