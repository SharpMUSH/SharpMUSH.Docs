---
title: "decompose()"
description: "SharpMUSH documentation for decompose()"
sidebar:
  hidden: true
---

## decompose()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`decompose(<string>)`

  decompose() works like escape() with the additional caveat that it inserts parse-able characters to recreate `<string>` exactly after one parsing. It takes care of multiple spaces, '%r's, and '%t's.

  Example:
```sharp
think decompose(This is \[a [ansi(y,test)]\][space(3)])
This is \[a%b[ansi(y,test)]\] %b%b
```

  A marked list separator decomposes into the `%*<...>` that makes it: see [list separators](/reference/sharpmush-help/list-separators/#list-separators).

```sharp
think decompose(a|b%*<|>c)
a|b%*<|>c
```

  A layout (box(), rule(), flex(), item(), figure(), ifpicture(), iflink(), fields(), tree(), node(), gauge(), bullets(), grid(), datatable(), datacolumns() and gradient()) decomposes into the call that builds it, with only the options that differ from the function's defaults. The game's layout_border and layout_theme are left out, so the call takes whatever the game has when it runs. A datacolumns() comes back as the datatable() it draws, and a badge() as its ansi().

```sharp
think decompose(box(Hello,Greeting,30,{{"border":"ascii"}}))
[box(Hello,Greeting,30,{{"border":"ascii"}})]
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@decompile output switches](/reference/sharpmush-help/decompile-command/#output-switches)
- [ESCAPE()](/reference/sharpmush-help/escape-function/#escape)
- [SECURE()](/reference/sharpmush-help/secure-function/#secure)
- [DECOMPOSEWEB()](/reference/sharpmush-help/decomposeweb-function/#decomposeweb)

</nav>

