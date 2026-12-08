---
title: "iname()"
description: "SharpMUSH documentation for iname()"
sidebar:
  hidden: true
---

## iname()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`iname(<object>)`

  iname() returns the name of `<object>` as seen from inside it: its NAMEFORMAT evaluated with %0 the object's dbref and %1 its accented name, or the accented name when it has no NAMEFORMAT. You must control `<object>`, be See_All, or be inside it; otherwise it returns #-1 PERMISSION DENIED.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@nameformat](/reference/sharpmush-help/nameformat-command/#nameformat)
- [@nameaccent](/reference/sharpmush-help/nameaccent-command/#nameaccent)
- [NAME()](/reference/sharpmush-help/name-function/#name)
- [FULLNAME()](/reference/sharpmush-help/fullname-function/#fullname)
- [ACCNAME()](/reference/sharpmush-help/accname-function/#accname)
- [CNAME()](/reference/sharpmush-help/moniker-function/#moniker)

</nav>

