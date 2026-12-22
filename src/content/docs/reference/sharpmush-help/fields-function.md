---
title: "fields()"
description: "SharpMUSH documentation for fields()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "fields-function",
  "lookup": "fields()",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "fields() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "fields() examples"
    },
    {
      "id": "wrapping-examples",
      "heading": "Wrapping examples",
      "lookup": "fields() wrapping examples"
    }
  ]
}
-->
## fields()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`fields(<options>, <label1>, <value1>[, ... , <labelN>, <valueN>])`

Labels and their values, the `Sex: Male` part of a sheet. The labels make one column, as wide as the longest; every value starts in the same column, and a value too long for its line wraps under itself rather than under the label. A value can be any text or layout. A field with an empty label carries on the value above it.

When the value column would be narrower than ten cells, each label goes on a line of its own with its value indented under it. In the web portal the fields are a definition list.

- [fields() options](/reference/sharpmush-help/fields-function/#options): label alignment, separator, leader, columns and stripes
- [fields() examples](/reference/sharpmush-help/fields-function/#examples): plain fields, right-aligned labels, leaders and separators
- [fields() wrapping examples](/reference/sharpmush-help/fields-function/#wrapping-examples): a long value, and a narrow width

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LFIELDS()](/reference/sharpmush-help/lfields-function/#lfields)
- [BOX()](/reference/sharpmush-help/box-function/#box)
- [FLEX()](/reference/sharpmush-help/flex-function/#flex)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [DATATABLE()](/reference/sharpmush-help/datatable-function/#datatable)
- [SCHEMARENDER()](/reference/sharpmush-help/schema-functions/#schemarender)

</nav>


### Options

Options (the first argument, which may be empty):
- `"border":"<style>"` and the border pieces - see [LAYOUT BORDERS](/reference/sharpmush-help/layout-borders/#layout-borders). They set the border of every box and rule inside that names none.
- `"theme":"<theme>"` - colours for the layout and everything inside it; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"width":<n>` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"align":"left"` or `"align":"right"` - where each label sits in its column. Left by default.
- `"sep":"<text>"` - after each label. `": "` by default.
- `"leader":"<text>"` - fills from a short label to the separator: `"leader":"."` draws `Name.....: `.
- `"cols":<n>` - deal the fields into that many columns side by side, down each column first. The columns stack when they do not fit.
- `"gap":<n>` - spaces between those columns. Three by default.
- `"stripe":true` - lays every second field on a background of its own, to help the eye along a row: the theme's `surface` colour, or dark grey when the theme has none. `"stripe":"<codes>"` uses that colour instead, in [ANSI()](/reference/sharpmush-help/ansi-function/#ansi) codes: `"stripe":"/#203040"`.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples

```sharp
> think fields({{"width":40}},Sex,Male,Species,Human,Origin,Super Robot Wars AG)
Sex:     Male
Species: Human
Origin:  Super Robot Wars AG
```

```sharp
> think fields({{"width":40,"align":"right"}},Sex,Male,Species,Human)
    Sex: Male
Species: Human
> think fields({{"width":40,"leader":"."}},Sex,Male,Species,Human)
Sex....: Male
Species: Human
> think fields({{"width":40,"sep":" = "}},HP,10/12,MP,4/8)
HP = 10/12
MP = 4/8
```

### Wrapping examples

```sharp
> think fields({{"width":30}},Quote,Hooooo? said the machine child as he laughed.)
Quote: Hooooo? said the
       machine child as he
       laughed.
> think fields({{"width":12}},Species,Human)
Species:
  Human
```
