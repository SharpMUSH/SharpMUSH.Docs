---
title: "Log Events"
description: "SharpMUSH documentation for Log Events"
sidebar:
  hidden: true
---

## Log Events
Events in the log tree are triggered when `@log` writes a message to a log. The switch names the log: `@log/err` triggers log\`err, and `@log` with no switch triggers log\`cmd. %# is whoever ran `@log`. The server's own log lines (connections, errors) go to the server log and do not trigger these.

- **log\`err** (*message*)
- **log\`cmd** (*message*)
- **log\`wiz** (*message*)
- **log\`conn** (*message*)
- **log\`trace** (*message*)
- **log\`check** (*message*)

*&lt;message&gt;* is the message as logged, as plain text.

- **log\`huh** (*message*)
- Triggered when a player types a command the game does not understand (Huh?) somewhere they do not control. *&lt;message&gt;* is PennMUSH's huh log line: "HUH: Name(#dbref) in Room(#dbref) \[Room's owner\]: command". %# is the player.

### Example
```sharp
> &LOG`WIZ #9=@cemit Admin=Logged by [name(%#)]: %<message>
> @log/wiz Moved the plot room.
Message logged to Wizard log.
```
