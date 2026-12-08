---
title: "oemit()"
description: "SharpMUSH documentation for oemit()"
sidebar:
  hidden: true
---

## oemit()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`oemit([<room>/]<object> [... <object>], <message>)`<br>
`nsoemit([<room>/]<object> [... <object>], <message>)`

  Sends `<message>` to all objects in `<room>` (default is the location of `<object>`(s)) except `<object>`(s), as per @oemit.

  nsoemit() works like @nsoemit.
