---
title: "callout()"
description: "SharpMUSH documentation for callout()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "callout-function",
  "lookup": "callout()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "readers",
      "heading": "What each client sees",
      "lookup": "callout() readers"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "callout() examples"
    }
  ]
}
-->
## callout()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`callout(<kind>, <body>[, <title>[, <options>]])`

*&lt;body&gt;* under a title, beside a bar in the kind's colour, for a note a reader should not miss. The title starts with the kind's icon and word, then *&lt;title&gt;* when there is one, so a reader without colour still knows what kind of note it is. *&lt;kind&gt;* is one of:

- `note` (or `info`) - something worth knowing, in the info colour
- `tip` - a suggestion, in the success colour
- `important` - something not to miss, in purple
- `warning` (or `caution`) - a risk, in the warning colour
- `danger` - harm or loss, in the error colour
- `secret` - something for those who can read it, in pink

These are the kinds a wiki page's `:::note[Title]` boxes take. *&lt;body&gt;* may hold line breaks and other layouts. An unknown kind returns `#-1 UNKNOWN CALLOUT KIND`.

Keep commands and code a reader should copy outside a callout: the bar is part of each line a terminal is sent.

*&lt;options&gt;* takes `"width"`, `"theme"`, `"class"` and `"id"`, as the other layout functions do; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names). The kind comes first because a callout always needs one; [BADGE()](/reference/sharpmush-help/badge-function/#badge) takes its kind last because it may be left out.

- [callout() readers](/reference/sharpmush-help/callout-function/#what-each-client-sees): the bar, the icon and the colours on each client
- [callout() examples](/reference/sharpmush-help/callout-function/#examples): a warning, a note without a title

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NOTICE()](/reference/sharpmush-help/notice-function/#notice)
- [DETAILS()](/reference/sharpmush-help/details-function/#details)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### What each client sees

A UTF-8 terminal draws the bar as a heavy vertical line and the icon as a symbol for its kind. A client without UTF-8 gets `|` for the bar and a letter for the icon: `i` note, `*` tip, `!` important and warning, `X` danger, `#` secret. The web portal draws a coloured strip beside the body. A screen reader hears the title and the body, without the bar.

The colours are theme colours, as [TONE()](/reference/sharpmush-help/tone-function/#tone)'s are, so each reader sees them in their own theme.

### Example
```sharp
> think callout(tip,Use +help first.,Stuck?)
| * Tip: Stuck?
| Use +help first.
```

### Examples

```sharp
> think callout(warning,Poses here are logged.,Combat zone)
| ! Warning: Combat zone
| Poses here are logged.
> think callout(note,Scenes start at 8pm.)
| i Note
| Scenes start at 8pm.
> think callout(hint,x)
#-1 UNKNOWN CALLOUT KIND
```
