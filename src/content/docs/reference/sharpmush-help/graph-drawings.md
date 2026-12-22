---
title: "Graph Drawings"
description: "SharpMUSH documentation for Graph Drawings"
sidebar:
  hidden: true
---

## Graph Drawings

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


```sharp
> think graph({{"width":40}},json(object,W,json(array,json(string,D),json(string,R))))
    +---+
    | W |
    +-+-+
      |
  +---+--+
  v      v
+---+  +---+
| D |  | R |
+---+  +---+
```

Mermaid text is best kept in an attribute, or read from a web API, so its brackets are not run as functions; [LIT()](/reference/sharpmush-help/lit-function/#lit) keeps them here:

```sharp
> think graph({{"syntax":"mermaid","width":40}},lit(graph LR; W[Whirl]-->D[Dual]; W-->|needs|R[Riposte]))
              +------+
          +-->| Dual |
+-------+ |   +------+
| Whirl +-+
+-------+ |   +---------+
          +-->| Riposte |
              +---------+
Whirl -> Riposte: needs
```
