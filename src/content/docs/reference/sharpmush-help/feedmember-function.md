---
title: "feedmember()"
description: "SharpMUSH documentation for feedmember()"
sidebar:
  hidden: true
---

## feedmember()

`feedmember(<feed>, <object>[, <field>])`

1 if *\<object\>* is a member of the feed, else 0. With *\<field\>*, one part of its membership: `joined_at` (the newest line id when it joined), `last_seen` (the line id it has read up to), or `gag` (1 or 0). Empty for an object that is not a member.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [feed functions](/reference/sharpmush-help/feed-functions/#feed-functions)

</nav>

