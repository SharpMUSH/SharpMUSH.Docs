---
title: "STICKY"
description: "SharpMUSH documentation for STICKY"
sidebar:
  hidden: true
---

## STICKY

**Flag: STICKY (things, rooms)**

When a STICKY thing is dropped, it goes to its home instead of staying in the current location, unless its owner is FIXED. When you move, STICKY things you carry but do not control go home.

A STICKY room with a drop-to keeps what is dropped in it until the last connected player leaves. Then its contents go through the drop-to, except STICKY things, which go home.
