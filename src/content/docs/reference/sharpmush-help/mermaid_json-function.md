---
title: "mermaid_json()"
description: "SharpMUSH documentation for mermaid_json()"
sidebar:
  hidden: true
---

## mermaid_json()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`mermaid_json(<text>[, <part>])`

A Mermaid flowchart as JSON. *&lt;part&gt;* is `graph` (the default: the JSON graph the graph functions take, an edge's label and line as its fields), `labels` (each node's label), `shapes`, or `direction`. So [JSON_GRAPH_REACH()](/reference/sharpmush-help/json-graph-reach-function/#json_graph_reach) and the rest work on a flowchart too.

It reads the `flowchart` or `graph` header and its direction (`TD`, `TB`, `LR`, `RL`, `BT`); nodes with labels in `[ ]`, `( )` or `{ }`; links `-->`, `---`, `-.->` and `==>`; and link labels `-->|text|`. Statements end at `;` or a line break. Anything else (`subgraph`, `style`, `classDef`, `click`, other diagrams) is `#-1 MERMAID: UNSUPPORTED AT LINE <n>`: links come only from [GRAPH()](/reference/sharpmush-help/graph-function/#graph)'s `labels`, which you write.

### Examples
```sharp
> think mermaid_json(graph LR;A-->|needs|B;B-.->C)
{"A":{"B":{"label":"needs"}},"B":{"C":{"line":"dotted"}},"C":{}}
> think mermaid_json(graph TD;A-->B;click A call x)
#-1 MERMAID: UNSUPPORTED AT LINE 1
```
