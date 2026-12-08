---
title: "u()"
description: "SharpMUSH documentation for u()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "u-function",
  "lookup": "u()",
  "since": "0.9.0",
  "aliases": [
    "UFUN()",
    "ULAMBDA()",
    "u"
  ],
  "sections": [
    {
      "id": "evaluation-identity",
      "heading": "Evaluation identity",
      "lookup": "u evaluation identity"
    },
    {
      "id": "attribute-call-examples",
      "heading": "Attribute call examples",
      "lookup": "u attribute call examples"
    }
  ],
  "redirects": {
    "U2": "u evaluation identity",
    "UFUN2": "u evaluation identity",
    "U3": "u attribute call examples",
    "UFUN3": "u attribute call examples"
  }
}
-->
## u()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`ufun([<object>/]<attribute>[, <arg0>[, ... , <arg29>]])`<br>
`ulambda([<object>/]<attribute>[, <arg0>[, ... , <arg29>]])`

ufun() evaluates `<attribute>` on `<object>` (or on the caller, if no `<object>` is given), and returns the result. Up to 30 `<arg>`s can be passed, available to the attribute as %0, %1, up to %9, and v(10) to v(29). This can be used to create "user defined functions".

u() is an alias for ufun(), for TinyMUSH compatability.

ulambda() is the same, but accepts anonymous attributes. See [anonymous attributes](/reference/sharpmush-help/anonymous-attributes/#anonymous-attributes).

### Evaluation identity

The attribute is evaluated by the object it's set on, with that object's priviledges, and NOT by the object using ufun(). Because of this, allowing arbitrary use of ufun() can be insecure.

You must be able to examine an attribute to ufun() it. You must also have equal privileges (in terms of mortal/Royalty/Wizard/God) to the object the attribute is on. However, attributes with the 'public' flag on can be evaluated by anyone. This is necessary for attributes like 'describe', but should not be set on attributes containing code unless you're sure it's safe for anyone to use them.

### Attribute call examples

Example:
```sharp
&testcmd Object=$test *: say ufun(testfun, %0); @emit %0
&testfun object=[strlen(%0)] [ucstr(%0)]
test string
Object says, "6 STRING"
string
```

A user-defined function may be as complex as you want it to be, subject to limits on recursion depth, number of function invocations, or cpu time that may be configured in the MUSH.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [anonymous attributes](/reference/sharpmush-help/anonymous-attributes/#anonymous-attributes)
- [UDEFAULT()](/reference/sharpmush-help/udefault-function/#udefault)
- [GET()](/reference/sharpmush-help/get-function/#get)
- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [ulocal()](/reference/sharpmush-help/ulocal-function/#ulocal)
- [pfun()](/reference/sharpmush-help/pfun-function/#pfun)
- [attribute flags](/reference/sharpmush-help/attribute-flags/#attribute-flags)
- [@include](/reference/sharpmush-help/include-command/#include)

</nav>

