---
title: "graph()"
description: "SharpMUSH documentation for graph()"
sidebar:
  hidden: true
---

## graph()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`graph(<options>, <graph>)`

A directed graph in layers, each node below the nodes that link to it. *&lt;graph&gt;* is the JSON [GRAPH_JSON()](/reference/sharpmush-help/graph-json-function/#graph_json) writes, or a Mermaid flowchart with `"syntax":"mermaid"` (see [MERMAID_JSON()](/reference/sharpmush-help/mermaid_json-function/#mermaid_json)). The portal draws boxes joined by curves; a telnet client boxes and lines when the graph fits (12 nodes at most), else one line a node (`A -> B, C`); a screen reader always the lines. A loop is told under the drawing, never drawn.

Options (the first argument, which may be empty):
- `"direction":"<way>"` - `down` (the default), `right`, `up` or `left`.
- `"start":"<nodes>"` - the nodes placed first, in the order a reader hears them.
- `"labels":{...}` - text for nodes, by name; it may carry colour and links.
- `"edges":{...}` - labels for links, keyed `"A>B"`.
- `"shapes":{...}` - `box`, `round` or `diamond`, by name.
- `"highlight":"<nodes>"` - nodes drawn in the accent, such as a [GRAPH_PATH()](/reference/sharpmush-help/graph-path-function/#graph_path).
- `"syntax":"mermaid"` - read *&lt;graph&gt;* as a Mermaid flowchart.
- `"width":<n>` and `"theme":"<theme>"` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"class":"<names>"` and `"id":"<name>"` - see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

See [GRAPH DRAWINGS](/reference/sharpmush-help/graph-drawings/#graph-drawings).
