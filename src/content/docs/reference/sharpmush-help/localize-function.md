---
title: "localize()"
description: "SharpMUSH documentation for localize()"
sidebar:
  hidden: true
---

## localize()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`localize(<code>)`

  localize() saves the q-registers, evaluates its argument, and restores the registers afterwards. It has the same effect as ulocal(), but doesn't require setting the code into an attribute.

  Examples:
```sharp
say setr(0, Outside)-[setr(0, Inside)]-%q0
You say, "Outside-Inside-Inside"
```

    > &INSIDE me=setr(0,Inside)<br>
    > say setr(0, Outside)-[ulocal(INSIDE)]-%q0<br>
    You say, "Outside-Inside-Outside"

    > say setr(0, Outside)-[localize(setr(0, Inside))]-%q0<br>
    You say, "Outside-Inside-Outside"


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LETQ()](/reference/sharpmush-help/letq-function/#letq)
- [setq()](/reference/sharpmush-help/setq-function/#setq)
- [R()](/reference/sharpmush-help/r-function/#r)
- [ulocal()](/reference/sharpmush-help/ulocal-function/#ulocal)
- [UDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)

</nav>

