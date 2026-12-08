---
title: "Exception"
description: "SharpMUSH documentation for Exception"
sidebar:
  hidden: true
---

## Exception
When an internal error escapes a command, SharpMUSH does **not** stay silent. The
command returns, and you are notified with:

```sharp
  #-1 EXCEPTION: {"id":"7ac09f1a5b6f","command":"@switch","type":"KeyNotFoundException"}
```

The payload is a single-line JSON object. Everyone sees three fields:

* `id`: a correlation id. The full error, including its stack trace, is in the
  server log under this same id. Quote it when you report the bug; a wizard can
  find the entry from it without you having to reproduce anything.
* `command`: the command word that failed.
* `type`: the class of error.

A wizard or royalty additionally sees `message` (the error text) and `inner` (the
chain of underlying errors). Those are withheld from everyone else because an
error message can quote a file path or a database connection string. Stack traces
are never sent to anyone in-game; they stay in the log, reachable by `id`.

This is a real error return, so softcode can test for it: `#-1 EXCEPTION:` is
always the prefix, and the rest is always valid JSON.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [pennmush compatibility](/reference/sharpmush-help/pennmush-compatibility/#pennmush-compatibility)

</nav>

