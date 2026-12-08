---
title: "Channel Functions"
description: "SharpMUSH documentation for Channel Functions"
---

<!-- help-article
{
  "corpus": "help",
  "id": "channel-functions",
  "lookup": "channel functions",
  "aliases": [],
  "sections": [
    {
      "id": "channels",
      "heading": "channels()",
      "lookup": "channels()",
      "aliases": []
    },
    {
      "id": "cowner",
      "heading": "cowner()",
      "lookup": "cowner()",
      "aliases": []
    },
    {
      "id": "cflags",
      "heading": "cflags()",
      "lookup": "cflags()",
      "aliases": [
        "clflags()"
      ]
    },
    {
      "id": "cstatus",
      "heading": "cstatus()",
      "lookup": "cstatus()",
      "aliases": []
    },
    {
      "id": "ctitle",
      "heading": "ctitle()",
      "lookup": "ctitle()",
      "aliases": []
    },
    {
      "id": "cbuffer",
      "heading": "cbuffer()",
      "lookup": "cbuffer()",
      "aliases": [
        "cdesc()",
        "cmsgs()",
        "cusers()"
      ]
    },
    {
      "id": "cmogrifier",
      "heading": "cmogrifier()",
      "lookup": "cmogrifier()",
      "aliases": []
    },
    {
      "id": "cinfo",
      "heading": "cinfo()",
      "lookup": "cinfo()",
      "aliases": []
    },
    {
      "id": "cwho",
      "heading": "cwho()",
      "lookup": "cwho()",
      "aliases": []
    },
    {
      "id": "crecall",
      "heading": "crecall()",
      "lookup": "crecall()",
      "aliases": []
    },
    {
      "id": "cbufferadd",
      "heading": "cbufferadd()",
      "lookup": "cbufferadd()",
      "aliases": []
    },
    {
      "id": "clock",
      "heading": "clock()",
      "lookup": "clock()",
      "aliases": []
    },
    {
      "id": "comalias",
      "heading": "comalias()",
      "lookup": "comalias()",
      "aliases": [
        "comtitle()",
        "chanobj()"
      ]
    },
    {
      "id": "chanfind",
      "heading": "chanfind()",
      "lookup": "chanfind()",
      "aliases": []
    },
    {
      "id": "chaninfo",
      "heading": "chaninfo()",
      "lookup": "chaninfo()",
      "aliases": []
    },
    {
      "id": "chanuser",
      "heading": "chanuser()",
      "lookup": "chanuser()",
      "aliases": [
        "chanusers()"
      ]
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "channel functions examples"
    }
  ]
}
-->
## Channel Functions

Functions inspect membership, privileges, history, and channel metadata. For channel emission, see [@CEMIT](/reference/sharpmush-help/cemit-command/#cemit).

### Examples

```sharp
> think channels(#123,on)
Public Admin
> think cowner(Public)
#1
> think cflags(Public)
Po
> think clflags(Public)
Player Open
> think cflags(Public,#123)
C
> think cstatus(#123,Public)
ON COMBINE
> think clock(Public/SPEAK)
!FLAG^GAGGED
> addcom pub=Public
> think comalias(me,Public)
pub
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@channel](/reference/sharpmush-help/channel-command/#channel)
- [@chat](/reference/sharpmush-help/chat-command/#chat)
- [@CEMIT](/reference/sharpmush-help/cemit-command/#cemit)
- [@CHANNEL CLOCK](/reference/sharpmush-help/channel-clock-command/#channel-clock)

</nav>


<div hidden>
<a class="help-topic-moved" id="channels" href="/reference/sharpmush-help/channels-function/" tabindex="-1">channels()</a>
<a class="help-topic-moved" id="cowner" href="/reference/sharpmush-help/cowner-function/" tabindex="-1">cowner()</a>
<a class="help-topic-moved" id="cflags" href="/reference/sharpmush-help/cflags-function/" tabindex="-1">cflags()</a>
<a class="help-topic-moved" id="cstatus" href="/reference/sharpmush-help/cstatus-function/" tabindex="-1">cstatus()</a>
<a class="help-topic-moved" id="ctitle" href="/reference/sharpmush-help/ctitle-function/" tabindex="-1">ctitle()</a>
<a class="help-topic-moved" id="cbuffer" href="/reference/sharpmush-help/cbuffer-function/" tabindex="-1">cbuffer()</a>
<a class="help-topic-moved" id="cmogrifier" href="/reference/sharpmush-help/cmogrifier-function/" tabindex="-1">cmogrifier()</a>
<a class="help-topic-moved" id="cinfo" href="/reference/sharpmush-help/cinfo-function/" tabindex="-1">cinfo()</a>
<a class="help-topic-moved" id="cwho" href="/reference/sharpmush-help/cwho-function/" tabindex="-1">cwho()</a>
<a class="help-topic-moved" id="crecall" href="/reference/sharpmush-help/crecall-function/" tabindex="-1">crecall()</a>
<a class="help-topic-moved" id="cbufferadd" href="/reference/sharpmush-help/cbufferadd-function/" tabindex="-1">cbufferadd()</a>
<a class="help-topic-moved" id="clock" href="/reference/sharpmush-help/clock-function/" tabindex="-1">clock()</a>
<a class="help-topic-moved" id="comalias" href="/reference/sharpmush-help/comalias-function/" tabindex="-1">comalias()</a>
<a class="help-topic-moved" id="chanfind" href="/reference/sharpmush-help/chanfind-function/" tabindex="-1">chanfind()</a>
<a class="help-topic-moved" id="chaninfo" href="/reference/sharpmush-help/chaninfo-function/" tabindex="-1">chaninfo()</a>
<a class="help-topic-moved" id="chanuser" href="/reference/sharpmush-help/chanuser-function/" tabindex="-1">chanuser()</a>
</div>
