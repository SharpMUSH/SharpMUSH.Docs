---
title: "lcon()"
description: "SharpMUSH documentation for lcon()"
sidebar:
  hidden: true
---

## lcon()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lcon(<object>[, <type>])`

  Returns a list of the dbrefs of objects which are located in `<object>`, the most recent arrival first.

  You can get the complete contents of any object you may examine, regardless of whether or not objects are dark. You can get the partial contents (obeying DARK/LIGHT/etc.) of your current location or the enactor (%#). You CANNOT get the contents of anything else, regardless of whether or not you have objects in it.

  When used on exits, this function returns #-1.

  For compatability with other codebases, a `<type>` can be given to limit the results. Valid `<type>`s are:<br>
    player             - equivalent to lplayers(`<object>`)<br>
    connect            - equivalent to lvplayers(`<object>`)<br>
    thing (or object)  - equivalent to lthings(`<object>`)<br>
    listen             - return only listening objects<br>
    puppet             - return only THINGs set PUPPET


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LEXITS()](/reference/sharpmush-help/lexits-function/#lexits)
- [LPLAYERS()](/reference/sharpmush-help/lplayers-function/#lplayers)
- [LTHINGS()](/reference/sharpmush-help/lthings-function/#lthings)
- [CON()](/reference/sharpmush-help/con-function/#con)
- [NEXT()](/reference/sharpmush-help/next-function/#next)
- [LVCON()](/reference/sharpmush-help/lvcon-function/#lvcon)
- [ZLCON()](/reference/sharpmush-help/zlcon-function/#zlcon)

</nav>

