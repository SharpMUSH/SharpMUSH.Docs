---
title: "registers()"
description: "SharpMUSH documentation for registers()"
sidebar:
  hidden: true
---

## registers()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`registers([<pattern>[, <types>[, <osep>]]])`

  The registers() function returns a list of the names of all existing registers of the specified `<types>`. `<types>` is a space-separated list containing zero or more of:

    qregisters - registers set with setq(), setr() and similar functions<br>
    args       - %0-%9 arguments<br>
    iter       - itext() context from iter() or @dolist<br>
    switch     - stext() context from switch() or @switch<br>
    regexp     - regexp capture names

  If `<types>` is empty, all types of registers are included. If `<pattern>` is specified, only registers whose name matches `<pattern>` will be included. The results are separated by `<osep>`, which defaults to a single space.

  The list returned may contain duplicates (for instance, if %0 and %q0 both have a value, the list will include "0" twice), and is not sorted in any particular order.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LISTQ()](/reference/sharpmush-help/listq-function/#listq)
- [setq()](/reference/sharpmush-help/setq-function/#setq)
- [LETQ()](/reference/sharpmush-help/letq-function/#letq)
- [R()](/reference/sharpmush-help/r-function/#r)
- [V()](/reference/sharpmush-help/v-function/#v)
- [STEXT()](/reference/sharpmush-help/stext-function/#stext)
- [ilev()](/reference/sharpmush-help/ilev-function/#ilev)
- [registers](/reference/sharpmush-help/registers/#registers)

</nav>

