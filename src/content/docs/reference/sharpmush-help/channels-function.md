---
title: "channels()"
description: "SharpMUSH documentation for channels()"
sidebar:
  hidden: true
---

## channels()

`channels([<player>][,<type>])`

- **channels()**: Lists channels visible to *\<player\>* (or me). If *\<type\>* is given, only shows channels of that type:
  - **all**: All visible channels (default)
  - **on**: Channels *\<player\>* is on
  - **off**: Channels *\<player\>* is not on
  - **quiet**: Just channel names, no extra info

With the `mux_arguments` @config option on, as after a TinyMUX import, channels() is TinyMUX's: `channels([<player>[, <delimiter>[, <offset>[, <limit>]]]])`. It lists the channels you can see; with a `<player>` other than `all`, only those whose owner `<player>` controls. It skips the first `<offset>` and lists at most `<limit>` when that is above 0.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions)

</nav>

