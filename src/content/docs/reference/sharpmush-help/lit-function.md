---
title: "lit()"
description: "SharpMUSH documentation for lit()"
sidebar:
  hidden: true
---

## lit()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lit(<string>)`

  This function returns `<string>` literally - without even squishing spaces, and without evaluating *anything*. This can be useful for writing ASCII maps with spaces or whatever.

  It can be a bit tricky to get a literal string with spaces into an attrib, however, since spaces are usually squished in setting an attribute. This example illustrates how to make it work:

    > @va me=$test: think {[lit(near       far)]}<br>
    Set.<br>
    > ex me/va<br>
    VA [#1]: $test: think {[lit(near       far)]}<br>
    > test<br>
    near       far

  Leaving out the {}'s will not work in the above.


<nav class="help-see-also" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DECOMPOSE()](/reference/sharpmush-help/decompose-function/#decompose)
- []]

</nav>

