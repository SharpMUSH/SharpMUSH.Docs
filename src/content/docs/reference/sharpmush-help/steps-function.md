---
title: "steps()"
description: "SharpMUSH documentation for steps()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "steps-function",
  "lookup": "steps()",
  "since": "1.1.6",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "steps() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "steps() examples"
    }
  ]
}
-->
## steps()

<p class="help-since">Since SharpMUSH 1.1.6</p>


`steps(<current>, <list>[, <delimiter>[, <options>]])`

Where a reader is in a run of stages, such as character generation or an application: the stages in *&lt;list&gt;* before *&lt;current&gt;* are done, *&lt;current&gt;* is under way, and the rest are to come. *&lt;current&gt;* is a stage's number, from 1, or its name. `0` means none has started and one past the last means all are done; anything else returns `#-1 NO SUCH STEP`. *&lt;delimiter&gt;* splits the list; a space by default.

A terminal gets the stages on one line, each marked done, current or to come: a tick, a filled dot and an empty dot on a UTF-8 terminal, `[x]`, `[>]` and `[ ]` without UTF-8. When that line does not fit, it is `Step 2 of 3: Concept`. A screen reader hears `Step 2 of 3: Concept. Done: Name.` The web portal draws circles along a line, the current one filled.

- [steps() options](/reference/sharpmush-help/steps-function/#options): down the page, width and theme
- [steps() examples](/reference/sharpmush-help/steps-function/#examples): on one line, by name, and too narrow

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TIMELINE()](/reference/sharpmush-help/timeline-function/#timeline)
- [BULLETS()](/reference/sharpmush-help/bullets-function/#bullets)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Options

Options (the last argument, which may be empty):
- `"vertical":true` - one stage on each line.
- `"width":<n>` and `"theme":"<theme>"` - as [BOX()](/reference/sharpmush-help/box-function/#box) takes them.
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Example
```sharp
> think steps(Concept,Name|Concept|Stats,|,{{"vertical":true}})
[x] Name
[>] Concept
[ ] Stats
```

### Examples

```sharp
> think steps(2,Name Concept Stats Submit)
[x] Name - [>] Concept - [ ] Stats - [ ] Submit
> think steps(Concept,Name|Concept|Stats,|)
[x] Name - [>] Concept - [ ] Stats
> think steps(2,Name Concept Stats Submit,,{{"width":20}})
Step 2 of 4: Concept
> think steps(Gear,Name Concept Stats)
#-1 NO SUCH STEP
```
