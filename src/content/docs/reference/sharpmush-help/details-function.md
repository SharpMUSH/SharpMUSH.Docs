---
title: "details()"
description: "SharpMUSH documentation for details()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "details-function",
  "lookup": "details()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "details() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "details() examples"
    }
  ]
}
-->
## details()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`details(<summary>, <content>[, <otherwise>[, <options>]])`

*&lt;summary&gt;* as a line the web portal opens to show *&lt;content&gt;*, for spoilers, long rules or a sheet section a reader may skip. A client that cannot open it in place, such as a telnet client or a screen reader on one, is sent *&lt;otherwise&gt;* instead, or the summary line alone when there is none. It is never sent *&lt;content&gt;*.

Write *&lt;otherwise&gt;* for the readers who cannot open it: a command that shows the content, a short version, or the content itself. *&lt;content&gt;* and *&lt;otherwise&gt;* may hold line breaks and other layouts.

- [details() options](/reference/sharpmush-help/details-function/#options): open from the start
- [details() examples](/reference/sharpmush-help/details-function/#examples): a summary alone, and a command for telnet readers

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CALLOUT()](/reference/sharpmush-help/callout-function/#callout)
- [IFPICTURE()](/reference/sharpmush-help/ifpicture-function/#ifpicture)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)
- [TABS()](/reference/sharpmush-help/tabs-function/#tabs)

</nav>


### Options

Options (the last argument, which may be empty):
- `"open":true` - the portal shows it open until the reader closes it.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Example
```sharp
> think details(House rules,No godmoding.,,{{"open":true}})
House rules
```

### Examples

```sharp
> think details(House rules,No godmoding.)
House rules
> think details(House rules,No godmoding.,Type +rules to read them.)
Type +rules to read them.
```

The portal shows `House rules` as a line with an arrow, and `No godmoding.` under it once opened.
