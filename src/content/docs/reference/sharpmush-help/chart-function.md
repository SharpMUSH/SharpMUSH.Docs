---
title: "chart()"
description: "SharpMUSH documentation for chart()"
sidebar:
  hidden: true
---

## chart()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`chart(<kind>, <values>[, <labels>[, <delimiter>[, <options>]]])`

Numbers as a picture: a `spark` (one line, no axes), `bar`s (one row each) or a `line`. The portal draws it in the theme's colours; a telnet client gets block characters (`#` without UTF-8), and a screen reader each label and value. A bar or line chart under 20 cells wide is drawn as a spark. *&lt;values&gt;* is a list of numbers and *&lt;labels&gt;* a label for each, both split on *&lt;delimiter&gt;* (a space when empty), as a list function's are.

Options (the last argument, which may be left out):
- `"caption":"<text>"` - what the chart shows.
- `"max":<n>`, `"min":<n>` - the scale's ends; the values' own by default, from 0.
- `"width":<n>` and `"theme":"<theme>"` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"class":"<names>"` and `"id":"<name>"` - see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

An unknown kind is `#-1 UNKNOWN CHART KIND`, and a value that is not a number `#-1 ARGUMENTS MUST BE NUMBERS`.

### Examples
```sharp
> think chart(spark,3 5 9 4 7 12 6)
,-+,=#=
> think chart(bar,15 14 13,Str Dex Con,,{{"width":40,"max":20}})
Str ######################### 15
Dex ####################### 14
Con ##################### 13
> think chart(bar,15|14|13,Str|Dex|Con,|,{{"width":40,"max":20}})
Str ######################### 15
Dex ####################### 14
Con ##################### 13
```
