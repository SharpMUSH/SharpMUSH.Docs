---
title: "crecall()"
description: "SharpMUSH documentation for crecall()"
sidebar:
  hidden: true
---

## crecall()

`crecall(<channel>[,<lines>[,<start>[,<osep>[,<timestamps?>]]]])`

- **crecall()**: The last *\<lines\>* lines of *\<channel\>*'s recall buffer, oldest first, joined by *\<osep\>* (a space by default). *\<lines\>* defaults to 10, and 0 means the whole buffer; *\<start\>* begins the replay at that line of the buffer. A true fifth argument prefixes each line with the time it was said. As with [@CHANNEL OTHER](/reference/sharpmush-help/channel-other-command/#channel-other), being able to join the channel is enough; membership is not required.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

