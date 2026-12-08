---
title: "eval()"
description: "SharpMUSH documentation for eval()"
sidebar:
  hidden: true
---

## eval()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`eval(<object>, <attribute>)`<br>
`eval(<string>)`<br>
`get_eval(<object>/<attribute>)`

  eval() with one argument, as TinyMUX takes it, evaluates `<string>` once more, as s() does: `think eval(lit([add(1,2)]))` gives `3`.

  eval() and get_eval() are similar to ufun(), in that they evaluate the given `<attribute>` on `<object>`. However, they change the enactor (%#) to the object executing the eval (%!). It does not modify the stack (%0-%9), so the attribute being evaled sees the same values for them that the calling code does. Unless you need this behavior, it is better to use u() instead, which hides the caller's stack.

  Example:
```sharp
&TEST Foo=%b%b%b-[name(me)] (%n)
&CMD Foo=$test: @emit ufun(me/test) ; @emit eval(me, test)
test
-Foo (Mike)
-Foo (Foo)
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [GET()](/reference/sharpmush-help/get-function/#get)
- [u()](/reference/sharpmush-help/u-function/#u)
- [EDEFAULT()](/reference/sharpmush-help/edefault-function/#edefault)

</nav>

