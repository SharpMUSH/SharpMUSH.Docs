---
title: "searchng()"
description: "SharpMUSH documentation for searchng()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "searchng-function",
  "lookup": "searchng()",
  "since": "1.0.0",
  "aliases": [
    "SEARCHNGOBJID()",
    "SEARCHOBJID()",
    "searchng",
    "searchngobjid",
    "searchobjid"
  ],
  "sections": []
}
-->
## searchng()

<p class="help-since">Since SharpMUSH 1.0.0</p>


`searchng([<player>[, <class>, <restriction>]...])`<br>
`searchngobjid([<player>[, <class>, <restriction>]...])`<br>
`searchobjid([<player>[, <class>, <restriction>]...])`

These are search() with a difference: searchng() leaves out objects being destroyed (those with the GOING flag), searchobjid() writes each object as an objid, and searchngobjid() does both. They take every form search() takes.

These functions come from RhostMUSH.

```sharp
> think searchng(me,type,thing)
#31 #52
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LSEARCH()](/reference/sharpmush-help/lsearch-function/#lsearch)
- [ZSEARCH()](/reference/sharpmush-help/zsearch-function/#zsearch)
- [OBJID()](/reference/sharpmush-help/objid-function/#objid)

</nav>

