---
title: "Signal Events"
description: "SharpMUSH documentation for Signal Events"
sidebar:
  hidden: true
---

## Signal Events
No arguments are passed to these events.

- **signal\`usr1**: Triggered when the SharpMUSH server process receives a "kill -USR1"
- **signal\`usr2**: Triggered when the SharpMUSH server process receives a "kill -USR2"

If these attributes exist, then SharpMUSH will **NOT** perform what it usually does when it receives a signal. In effect, these override the default actions: USR1 restarts the server, as `@shutdown/reboot` does, and USR2 takes a backup, as `@dump` does. Players stay connected through a restart.

To announce a restart to every connected player first, and dump on USR2:
```sharp
&SIGNAL`USR1 #9=@nspemit/list lwho()=[notice(GAME,Reboot w/o disconnect from game account\, please wait.)] ; @shutdown/reboot
&SIGNAL`USR2 #9=@dump
```
