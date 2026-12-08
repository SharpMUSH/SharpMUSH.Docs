---
title: "MYOPIC"
description: "SharpMUSH documentation for MYOPIC"
sidebar:
  hidden: true
---

## MYOPIC

**Flag: MYOPIC (players)**

A MYOPIC player sees names without dbrefs and flags, even on objects they control, as a player who controls nothing would. It applies to `look`, room contents and `inventory`. The flag is read from the object's owner, so it also applies to the player's objects.

Example, carrying a thing named Widget:
```
> @set me=MYOPIC
> inventory
```

Output:
```
You are carrying:
Widget
```
