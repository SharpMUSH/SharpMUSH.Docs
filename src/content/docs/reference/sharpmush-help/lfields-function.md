---
title: "lfields()"
description: "SharpMUSH documentation for lfields()"
sidebar:
  hidden: true
---

## lfields()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`lfields(<options>, <labels>, <values>[, <delimiter>])`

[FIELDS()](/reference/sharpmush-help/fields-function/#fields) with the labels in one list and the values in another, the way [LALIGN()](/reference/sharpmush-help/align/#align) takes [ALIGN()](/reference/sharpmush-help/align/#align)'s columns as a list. The first label goes with the first value, and so on. Use it when the fields are only known when the code runs, such as a sheet built from a list of attributes.

*&lt;delimiter&gt;* splits both lists; a space by default. Labels such as `Full Name` need another one. The two lists must have as many items as each other, or it returns `#-1 NUMBER OF WORDS MUST BE EQUAL`. Two empty lists draw nothing.

*&lt;options&gt;* are [fields() options](/reference/sharpmush-help/fields-function/#options).

### Examples
```sharp
> think lfields({{"width":40}},Sex Species,Male Human)
Sex:     Male
Species: Human
> think lfields({{"width":40}},Sex|Species|Origin,Male|Human|Super Robot Wars AG,|)
Sex:     Male
Species: Human
Origin:  Super Robot Wars AG
> think lfields({{"width":40}},Sex Species,Male)
#-1 NUMBER OF WORDS MUST BE EQUAL
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FIELDS()](/reference/sharpmush-help/fields-function/#fields)
- [LALIGN()](/reference/sharpmush-help/align/#align)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

