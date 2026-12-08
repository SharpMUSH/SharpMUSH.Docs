---
title: "ON-VACATION"
description: "SharpMUSH documentation for ON-VACATION"
sidebar:
  hidden: true
---

## ON-VACATION

**Flag: ON-VACATION (players)**

The flag is aliased to ON_VACATION, ONVACATION and VACATION.

Set ON-VACATION to tell other players you are away for a while. A game's own code may test it with `hasflag()`.

While it is set, you are reminded at each scheduled purge (see '@config purge_interval'), and you are reminded to clear it when you connect.

Output when you connect:
```
Welcome back from vacation! Don't forget to unset your ON-VACATION flag
```
