---
title: "ldatatable()"
description: "SharpMUSH documentation for ldatatable()"
sidebar:
  hidden: true
---

## ldatatable()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`ldatatable(<options>, <headings>, <rows>[, <delimiter>])`

[DATATABLE()](/reference/sharpmush-help/datatable-function/#datatable) with its rows given as one list, so one [ITER()](/reference/sharpmush-help/iter-function/#iter) can make a row for each record. It has two delimiters:
- *&lt;delimiter&gt;* splits *&lt;rows&gt;* into rows. A space when none is given.
- The `delim` option splits the headings and each row's cells. `|` by default; see [datatable() delimiters](/reference/sharpmush-help/datatable-function/#delimiters).

It takes [datatable() options](/reference/sharpmush-help/datatable-function/#options) and gives way on a narrow screen the same way. An empty list draws the headings alone.

### Examples
```sharp
> think ldatatable({{"width":30}},Name|>Score,iter(Ann:10 Bob:7,[before(##,:)]|[after(##,:)]))
Name                     Score
------------------------------
Ann                         10
Bob                          7
```

Cells that hold spaces need another delimiter between the rows:

```sharp
> think ldatatable({{"width":30}},Name|Doing,Mannaz|Hooooo?%rRaya|Writing a scene,%r)
Name        Doing
------------------------------
Mannaz      Hooooo?
Raya        Writing a scene
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [DATATABLE()](/reference/sharpmush-help/datatable-function/#datatable)
- [DATACOLUMNS()](/reference/sharpmush-help/datacolumns-function/#datacolumns)
- [ITER()](/reference/sharpmush-help/iter-function/#iter)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

