---
title: "pane()"
description: "SharpMUSH documentation for pane()"
sidebar:
  hidden: true
---

## pane()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`pane(<text>, <name>[, <title>])`

Sends *&lt;text&gt;* to a pane of its own (a window or region the client keeps apart from the main output), opening it if the client has none by that name. *&lt;title&gt;* is what the pane is labelled.

A client with no panes shows the text where it is, which is why the text is inside the function rather than sent after it.

### Example
```sharp
> @pemit %#=pane(u(fun`map),map,The Map)
```
