---
title: "examine"
description: "SharpMUSH documentation for examine"
sidebar:
  hidden: true
---

## examine

<p class="help-since">Since SharpMUSH 0.9.0</p>

`examine[/<switches>] <object>[/<attribute>]`

Displays all available information about `<object>`. `<object>` may be an object, 'me' or 'here'. You must control the object to examine it. If you do not own the object, or it is not visible, you will just see the name of the object's owner. May be abbreviated 'ex `<object>`'. If the attribute parameter is given, you will only see that attribute (good for looking at code). You can also wildcard match on attributes.<br>
The * wildcard matches any number of characters except a backtick (`).<br>
The ? wildcard matches a single character except a backtick (`).<br>
The ** wildcard matches any number of characters, including backticks.<br>
For example, to see all the attributes that began with a 'v' you could do ex `<object>`/v**

`examine` outputs the dbref of the object examined. `examine #acct:<key>` shows an account instead; see [accounts examine](/reference/sharpmush-help/accounts/#examining-and-decompiling-an-account).

The `/brief` switch is equivalent to the 'brief' command.<br>
The `/debug` switch is wizard-only and shows raw values for certain fields in an object.<br>
The `/mortal` switch shows an object as if you were a mortal other than the object's owner and is primarily useful to admins. This switch ignores the object's VISUAL flag (but not its attribute flags)<br>
The `/parent` switch show attributes that would be inherited from the object's parents, if you have permission to examine the attributes on the parent.<br>
The `/all` switch shows the values of VEILED attributes.<br>
The `/opaque` switch omits contents listings.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [attribute trees](/reference/sharpmush-help/attribute-trees/#attribute-trees)
- [brief](/reference/sharpmush-help/brief/#brief)
- [accounts examine](/reference/sharpmush-help/accounts/#examining-and-decompiling-an-account)
- [LATTR()](/reference/sharpmush-help/lattr-function/#lattr)
- [WILDCARDS](/reference/sharpmush-help/wildcards/#wildcards)

</nav>

