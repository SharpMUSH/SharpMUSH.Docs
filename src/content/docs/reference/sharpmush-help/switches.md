---
title: "Switches"
description: "SharpMUSH documentation for Switches"
sidebar:
  hidden: true
---

## Switches

  Commands can have "switches" which modify the behavior of the command. Switches are attached after the end of a command. For example, most people are familiar with the command

    `@lock` me==me

  The "enter" switch to `@lock` allows you to lock who can enter:

    `@lock`/enter me==me

  A command may have multiple switches:

    `@pemit`/noeval/silent me=Hi!

  Help on the switches available for a command is available in the help file for that command.<br>
  (If you are looking for information on `@switch`, see [@switch](/reference/sharpmush-help/switch-command/#switch).)
