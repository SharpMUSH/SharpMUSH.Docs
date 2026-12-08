---
title: "listq()"
description: "SharpMUSH documentation for listq()"
sidebar:
  hidden: true
---

## listq()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`listq([<pattern>])`<br>
`unsetq([<pattern1> [<pattern2> [...]]])`

  listq() returns a space-separated list of set q-registers with values available in the current q-register scope. If `<pattern>` is provided, then only those that match the wildcard pattern `<pattern>` will be returned.

  unsetq() without arguments clears all registers. Otherwise, unsetq() treats its arguments as lists of register name patterns, and will unset all those registers within the local scope. TinyMUX names one register an argument: `unsetq(a,b)` clears a and b.

  If unsetq() is inside of a letq(), and does not have an argument, it will clear the registers that letq() has protected. unsetq() with arguments clears the specified registers.

  unsetq(`<arg>`) will clear all registers returned by listq(`<arg>`).

  Example:
```sharp
think setq(name,Walker,num,#6061,loc,Bahamas)[listq()]
LOC NAME NUM
think setq(name,Walker,num,#6061,loc,Bahamas)[listq(n*)]
NAME NUM
think setq(name,Walker,num,#6061,loc,Bahamas)[unsetq(name)][listq()]
LOC NUM
think setq(name,Walker,num,#6061,loc,Bahamas)[unsetq(n*)][listq()]
LOC
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [setq()](/reference/sharpmush-help/setq-function/#setq)
- [LETQ()](/reference/sharpmush-help/letq-function/#letq)
- [R()](/reference/sharpmush-help/r-function/#r)
- [LOCALIZE()](/reference/sharpmush-help/localize-function/#localize)
- [REGISTERS()](/reference/sharpmush-help/registers-function/#registers)
- [WILDCARDS](/reference/sharpmush-help/wildcards/#wildcards)
- [setqm()](/reference/sharpmush-help/setqm-function/#setqm)

</nav>

