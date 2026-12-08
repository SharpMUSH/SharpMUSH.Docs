---
title: "if()"
description: "SharpMUSH documentation for if()"
sidebar:
  hidden: true
---

## if()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`if(<condition>, <true expression>[, <false expression>])`<br>
`ifelse(<condition>, <true expression>[, <false expression>])`

  These functions evaluate the `<condition>` and return `<true expression>` if the `<condition>` is true, or `<false expression>` (if provided) if the `<condition>` is false. Only the returned `<expression>` is evaluated. The two are the same function: PennMUSH requires all three arguments of ifelse(), RhostMUSH does not.

  In the expression that is evaluated, "#$" stands for the evaluated `<condition>`, unless a switch() around or inside it names its own `<string>`. The value is never evaluated as code. The branch also counts as a switch on the `<condition>` for stext(), %$0 and slev(). See [compatibility parser in case and if](/reference/sharpmush-help/compatibility-parser/#-in-case-and-if).

```sharp
> think if(abc,You typed #$.)
You typed abc.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [switch()](/reference/sharpmush-help/switch-function/#switch)
- [@if](/reference/sharpmush-help/if-command/#if)
- [@break](/reference/sharpmush-help/break-command/#break)
- [COND()](/reference/sharpmush-help/cond-function/#cond)

</nav>

