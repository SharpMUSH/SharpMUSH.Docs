---
title: "Feed Functions"
description: "SharpMUSH documentation for Feed Functions"
---

<!-- help-article
{
  "corpus": "help",
  "id": "feed-functions",
  "lookup": "feed functions",
  "aliases": [],
  "sections": [
    {
      "id": "feedmsg",
      "heading": "feedmsg()",
      "lookup": "feedmsg()",
      "aliases": []
    },
    {
      "id": "feedrecall",
      "heading": "feedrecall()",
      "lookup": "feedrecall()",
      "aliases": []
    },
    {
      "id": "feeds",
      "heading": "feeds()",
      "lookup": "feeds()",
      "aliases": []
    },
    {
      "id": "feedinfo",
      "heading": "feedinfo()",
      "lookup": "feedinfo()",
      "aliases": []
    },
    {
      "id": "feedwho",
      "heading": "feedwho()",
      "lookup": "feedwho()",
      "aliases": []
    },
    {
      "id": "feedmember",
      "heading": "feedmember()",
      "lookup": "feedmember()",
      "aliases": []
    },
    {
      "id": "feedunread",
      "heading": "feedunread()",
      "lookup": "feedunread()",
      "aliases": []
    },
    {
      "id": "feedsof",
      "heading": "feedsof()",
      "lookup": "feedsof()",
      "aliases": []
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "feed functions examples"
    }
  ]
}
-->
## Feed Functions

These functions read feeds (see [@feed](/reference/sharpmush-help/feed-command/#feed)); they change nothing. Like @feed, they answer only code that controls the kind's owner, or that holds the `feed.admin` permission: a kind's own system reads its feeds, and players read them only through that system's commands. Otherwise they return `#-1 PERMISSION DENIED`. A kind that does not exist is `#-1 NO SUCH FEED KIND`, and a feed name that is not `<kind>/<key>` is `#-1 INVALID FEED`.

### Examples

```sharp
> think feedsof(*Ann, radio)
radio/101.5
> think feedwho(radio/101.5)
#12:1790888816538 #44:1790888816839
> think iter(feedrecall(radio/101.5, 2), feedmsg(##, name): [feedmsg(##, text)], %b, %r)
Ann: Coming in.
Bo: Copy that.
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@feed](/reference/sharpmush-help/feed-command/#feed)

</nav>


<div hidden>
<a class="help-topic-moved" id="feedmsg" href="/reference/sharpmush-help/feedmsg-function/" tabindex="-1">feedmsg()</a>
<a class="help-topic-moved" id="feedrecall" href="/reference/sharpmush-help/feedrecall-function/" tabindex="-1">feedrecall()</a>
<a class="help-topic-moved" id="feeds" href="/reference/sharpmush-help/feeds-function/" tabindex="-1">feeds()</a>
<a class="help-topic-moved" id="feedinfo" href="/reference/sharpmush-help/feedinfo-function/" tabindex="-1">feedinfo()</a>
<a class="help-topic-moved" id="feedwho" href="/reference/sharpmush-help/feedwho-function/" tabindex="-1">feedwho()</a>
<a class="help-topic-moved" id="feedmember" href="/reference/sharpmush-help/feedmember-function/" tabindex="-1">feedmember()</a>
<a class="help-topic-moved" id="feedunread" href="/reference/sharpmush-help/feedunread-function/" tabindex="-1">feedunread()</a>
<a class="help-topic-moved" id="feedsof" href="/reference/sharpmush-help/feedsof-function/" tabindex="-1">feedsof()</a>
</div>
