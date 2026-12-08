---
title: "Caller"
description: "SharpMUSH documentation for Caller"
sidebar:
  hidden: true
---

## Caller
  The caller is the object which causes an attribute to be evaluated (for instance, by using `ufun()` or a similar function). The substitution %@ evaluates to the caller's dbref. It's particularly useful for functions with side-effects, to check that the object evaluating the function has permission.

  Example:
```sharp
    > &cmd_test Foo=$test: @emit ufun(Bar/fun_test)
    > &fun_test Bar=%n(%#) typed 'test', and [name(%@)](%@) ufun()'d this!
    > test
    Mike(#5) typed 'test', and Foo(#6) ufun()'d this!
```

```sharp
    > &wizfun Foo=if(hasflag(%@, Wizard), ufun(wizfun2), #-1 Sorry)
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [%#](/reference/sharpmush-help/enactor/#enactor)
- [%!](/reference/sharpmush-help/executor/#executor)
- [%:](/reference/sharpmush-help/enactor/#enactor)

</nav>

