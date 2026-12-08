---
title: "Page Events"
description: "SharpMUSH documentation for Page Events"
sidebar:
  hidden: true
---

## Page Events
- **page\`message** (*speaker*, *recipients*, *style*, *name*, *message*, *time*, *id*)
- Triggered after a page reaches at least one recipient. *&lt;recipients&gt;* is the objids of the players it reached: one who is not connected, is HAVEN, refuses pages from the pager, or whose page lock the pager fails is not among them. *&lt;style&gt;* is one of say, pose or semipose. *&lt;name&gt;* is as the recipients' terminal shows it, with the page alias when page_aliases is on. *&lt;message&gt;* keeps its colour. *&lt;time&gt;* is milliseconds since 1970. *&lt;id&gt;* is the page's id, from the sequence channel line ids come from; when the page_log option is on, it is the id the page log keeps the page under (see [page log](/reference/sharpmush-help/page/#page-log)).
