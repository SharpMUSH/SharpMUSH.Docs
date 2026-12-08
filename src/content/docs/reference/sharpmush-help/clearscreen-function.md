---
title: "clearscreen()"
description: "SharpMUSH documentation for clearscreen()"
sidebar:
  hidden: true
---

## clearscreen()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`clearscreen()`

Clears what the player has been shown. A terminal and an MXP client are sent the ANSI sequence for it, Pueblo `<xch_page clear="text">`, and the portal an element it acts on.
