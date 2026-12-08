---
title: "step()"
description: "SharpMUSH documentation for step()"
sidebar:
  hidden: true
---

## step()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`step([<obj>/]<attr>, <list>, <step>[, <delim>[, <osep>]])`

  This function is similar to map(), except you can pass up to 30 elements of the list at a time, in %0-%9 and %`<10>`-%`<29>` (or r(10,args)-r(29,args)). `<step>` must be between 1 and 30. A step of 1 calls the attribute once per element with %1 unset. If the elements of the list can't be split up evenly, the last evaluation will run with some of the registers unset; the %+ substitution or the registers() function can be used to see which/how many are set.

  Example:
```sharp
&foo me=%0 - %1 - %2
think step(foo, a b c d e, 3,, %r)
a - b - c
d - e -
```

  Using registers() to avoid extra delimiters:<br>
    > &foo me=iter(sort(registers(,args),n),r(%i0,args),,%b-%b)<br>
    > think step(foo, a b c d e, 3,, %r)<br>
    a - b - c<br>
    d - e


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STEPARGS()](/reference/sharpmush-help/stepargs-function/#stepargs)
- [MAP()](/reference/sharpmush-help/map-function/#map)
- [iter()](/reference/sharpmush-help/iter-function/#iter)
- [fold()](/reference/sharpmush-help/fold-function/#fold)
- [anonymous attributes](/reference/sharpmush-help/anonymous-attributes/#anonymous-attributes)
- [REGISTERS()](/reference/sharpmush-help/registers-function/#registers)
- [MIX()](/reference/sharpmush-help/mix-function/#mix)
- [while()](/reference/sharpmush-help/while-function/#while)

</nav>

