---
title: "letq()"
description: "SharpMUSH documentation for letq()"
sidebar:
  hidden: true
---

## letq()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`letq([<reg1>, <value1>[, ... , <regN>, <valueN>], ]<expr>)`

  letq() saves the current values of the given q-`<reg>`isters, sets them to new `<value>`s, evaluates `<expr>` and then restores the saved registers. It does not restore registers that are not listed. None of the values can see the updated contents of the registers -- they are only visible to `<expr>`.

  It returns the result of `<expr>`.

  Examples:
```sharp
think setr(A, 1):[letq(A, 2, %qA)]:%qA
1:2:1
think setr(A, 1)[setr(B,1)]:[letq(A, 2, %qA[setr(B,2)])]:%qA%qB
11:22:12
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [setq()](/reference/sharpmush-help/setq-function/#setq)
- [LISTQ()](/reference/sharpmush-help/listq-function/#listq)
- [LOCALIZE()](/reference/sharpmush-help/localize-function/#localize)
- [ulocal()](/reference/sharpmush-help/ulocal-function/#ulocal)
- [R()](/reference/sharpmush-help/r-function/#r)

</nav>

