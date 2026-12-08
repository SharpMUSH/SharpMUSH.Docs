---
title: "edefault()"
description: "SharpMUSH documentation for edefault()"
sidebar:
  hidden: true
---

## edefault()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`edefault([<obj>/]<attr>, <default case>)`

  This function returns the evaluated value of `<obj>`/`<attr>`, as if retrieved via the get_eval() function, if the attribute exists. Otherwise, it evaluates `<default case>`, and returns that; `<default case>` is only evaluated then. An attribute you may not read is refused with `#-1 NO PERMISSION TO GET ATTRIBUTE`, not answered with `<default case>`.

  Example:
```sharp
&TEST me=You have lost [rand(10)] marbles.
say edefault(me/Test,You have no marbles.)
You say, "You have lost 6 marbles."
```

    > &TEST me<br>
    > say edefault(me/Test,You have no marbles.)<br>
    You say, "You have no marbles."


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [GET()](/reference/sharpmush-help/get-function/#get)
- [EVAL()](/reference/sharpmush-help/eval-function/#eval)
- [u()](/reference/sharpmush-help/u-function/#u)
- [DEFAULT()](/reference/sharpmush-help/default-function/#default)
- [UDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)
- [HASATTR()](/reference/sharpmush-help/hasattr-function/#hasattr)
- [GET_EVAL()](/reference/sharpmush-help/eval-function/#eval)
- [ULDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)

</nav>

