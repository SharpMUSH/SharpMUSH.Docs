---
title: "Page Functions"
description: "SharpMUSH documentation for Page Functions"
---

<!-- help-article
{
  "corpus": "help",
  "id": "page-functions",
  "lookup": "page functions",
  "aliases": [],
  "sections": [
    {
      "id": "pagerecall",
      "heading": "pagerecall()",
      "lookup": "pagerecall()",
      "aliases": []
    },
    {
      "id": "pageconversations",
      "heading": "pageconversations()",
      "lookup": "pageconversations()",
      "aliases": []
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "page functions examples"
    }
  ]
}
-->
## Page Functions

These functions read your own page log, the same reads as `page/recall` and `page/conversations` (see [page recall](/reference/sharpmush-help/page/#page-recall)). They are SharpMUSH extensions: PennMUSH keeps no page log. They only read: they send nothing and trigger nothing. While the `page_log` @config option is off, both return `#-1 PAGE LOGGING IS OFF`.

### Examples

```sharp
> think pagerecall(Airwolf,2)
You paged Airwolf with 'hi there!'
Airwolf pages: hello!
> think pageconversations()
#12:1790888816538|#12:1790888816538 #44:1790888816839
> think pagerecall(first(pageconversations(),|),1)
Airwolf pages: hello!
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [page](/reference/sharpmush-help/page/#page)
- [page log](/reference/sharpmush-help/page/#page-log)
- [crecall()](/reference/sharpmush-help/crecall-function/#crecall)

</nav>


<div hidden>
<a class="help-topic-moved" id="pagerecall" href="/reference/sharpmush-help/pagerecall-function/" tabindex="-1">pagerecall()</a>
<a class="help-topic-moved" id="pageconversations" href="/reference/sharpmush-help/pageconversations-function/" tabindex="-1">pageconversations()</a>
</div>
