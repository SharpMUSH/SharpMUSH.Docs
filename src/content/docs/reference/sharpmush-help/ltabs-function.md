---
title: "ltabs()"
description: "SharpMUSH documentation for ltabs()"
sidebar:
  hidden: true
---

## ltabs()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`ltabs(<options>, <labels>, <contents>[, <delimiter>[, <otherwise>]])`

[TABS()](/reference/sharpmush-help/tabs-function/#tabs) with the labels in one list and the contents in another. *&lt;delimiter&gt;* splits both; a space by default. The lists must have as many items as each other, or it returns `#-1 NUMBER OF WORDS MUST BE EQUAL`. *&lt;otherwise&gt;*, when given, is what a reader whose client cannot switch panes is sent, as in [TABS()](/reference/sharpmush-help/tabs-function/#tabs).

### Examples
```sharp
> think ltabs({{}},Stats|Gear,Str 3|Sword,|,See +sheet.)
See +sheet.
> think ltabs({{}},Stats Gear,Str)
#-1 NUMBER OF WORDS MUST BE EQUAL
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TABS()](/reference/sharpmush-help/tabs-function/#tabs)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

