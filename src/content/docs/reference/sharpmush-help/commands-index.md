---
title: "Commands Overview"
description: "SharpMUSH documentation for Commands Overview"
---

<!-- help-article
{
  "corpus": "help",
  "id": "commands-index",
  "lookup": "Commands",
  "aliases": [],
  "sections": [
    {"id": "at-commands", "heading": "@-commands", "lookup": "commands with @"},
    {"id": "login", "heading": "At the login screen and on a connection", "lookup": "commands at login"},
    {"id": "game", "heading": "Commands the game runs", "lookup": "commands the game runs"}
  ]
}
-->
## Commands

Help is available for the following MUSH commands:

|             |             |             |             |             |
|-------------|-------------|-------------|-------------|-------------|
| [ahelp](/reference/sharpmush-help/ahelp/#ahelp)     | [anews](/reference/sharpmush-help/ahelp/#ahelp)     | [brief](/reference/sharpmush-help/brief/#brief)     | [buy](/reference/sharpmush-help/buy/#buy)       | [dbg](/reference/sharpmush-help/dbg-command/#dbg)       |
| [desert](/reference/sharpmush-help/desert/#desert)    | [dismiss](/reference/sharpmush-help/dismiss/#dismiss)   | [DOING](/reference/sharpmush-help/who/#who)     | [drop](/reference/sharpmush-help/drop/#drop)      | [empty](/reference/sharpmush-help/empty/#empty)     |
| [enter](/reference/sharpmush-help/enter/#enter)     | [events](/reference/sharpmush-help/events/#events)    | [examine](/reference/sharpmush-help/examine/#examine)   | [follow](/reference/sharpmush-help/follow/#follow)    | [get](/reference/sharpmush-help/get/#get)       |
| [give](/reference/sharpmush-help/give/#give)      | [go](/reference/sharpmush-help/go/#go)        | [help](/reference/sharpmush-help/help/#help)      | [home](/reference/sharpmush-help/homes/#homes)      | [inventory](/reference/sharpmush-help/inventory/#inventory) |
| [leave](/reference/sharpmush-help/leave/#leave)     | [LOGOUT](/reference/sharpmush-help/logout/#logout)    | [look](/reference/sharpmush-help/look/#look)      | [lpage](/reference/sharpmush-help/lpage-command/#lpage)     | [move](/reference/sharpmush-help/go/#go)      |
| [mrpage](/reference/sharpmush-help/mrpage-command/#mrpage)    | [news](/reference/sharpmush-help/news/#news)      | [page](/reference/sharpmush-help/page/#page)      | [pose](/reference/sharpmush-help/pose/)      | [QUIT](/reference/sharpmush-help/quit/#quit)      |
| [read](/reference/sharpmush-help/look/#look)      | [say](/reference/sharpmush-help/quote/)       | [score](/reference/sharpmush-help/score/#score)     | [teach](/reference/sharpmush-help/teach/#teach)     | [think](/reference/sharpmush-help/think/#think)     |
| [unfollow](/reference/sharpmush-help/unfollow/#unfollow)  | [use](/reference/sharpmush-help/use/#use)       | [walk](/reference/sharpmush-help/walk/#walk)      | [whisper](/reference/sharpmush-help/whisper/#whisper)   | [WHO](/reference/sharpmush-help/who/#who)       |
| [with](/reference/sharpmush-help/with/#with)      | ["](/reference/sharpmush-help/quote/)         | [:](/reference/sharpmush-help/pose/)         | [;](/reference/sharpmush-help/pose/)         | [+](/reference/sharpmush-help/chat-command/#chat)         |
| [&](/reference/sharpmush-help/ampersand/)         | [~](/reference/sharpmush-help/tilde/)         | [}](/reference/sharpmush-help/close-brace/)         |             |             |

The `]` prefix runs a command without evaluating its arguments; see [literal command](/reference/sharpmush-help/literal-command/).

- [commands with @](/reference/sharpmush-help/commands-index/#-commands): the @-commands, which have permanent effects
- [commands at login](/reference/sharpmush-help/commands-index/#at-the-login-screen-and-on-a-connection): login-screen, account, connection and MUX channel commands
- [commands the game runs](/reference/sharpmush-help/commands-index/#commands-the-game-runs): HUH_COMMAND, WARN_ON_MISSING and unimplemented commands

From plugins: [ooc](/reference/sharpmush-help/ooc-command/#ooc)

### @-commands

In addition to these, there are several types of '@' commands. @-commands are usually commands which have permanent effects on the MUSH (such as creating a new object). Here are the help topics on @-commands:

- [@-ATTRIBUTES](/reference/sharpmush-help/attributes-command/#-attributes)
- [@-BUILDING](/reference/sharpmush-help/building-command/#-building)
- [@-GENERAL](/reference/sharpmush-help/general-command/#-general)
- [@-WIZARD](/reference/sharpmush-help/wizard-command/#-wizard)

From plugins: [@world](/reference/sharpmush-help/world-command/#world)

### At the login screen and on a connection

At the login screen, [connect](/reference/sharpmush-help/connect/#connect) reaches a character. On a game with web-portal accounts, [register](/reference/sharpmush-help/register/#register) and [login](/reference/sharpmush-help/login/#login) reach your account, [create](/reference/sharpmush-help/create/#create) and [play](/reference/sharpmush-help/play/#play) create and connect its characters, and [claim](/reference/sharpmush-help/claim/#claim) adds a character you already have. See [accounts](/reference/sharpmush-help/accounts/#accounts).

Commands that act on your connection rather than your character are listed in [socket commands](/reference/sharpmush-help/socket-commands/#socket-commands). Players used to MUX can also use its channel commands; see [MUX Comsys](/reference/sharpmush-help/mux-comsys/#mux-comsys).

### Commands the game runs

The game runs two commands itself, and either can be @hooked: [HUH_COMMAND](/reference/sharpmush-help/huh_command/#huh_command) for a line no command matches, and [WARN_ON_MISSING](/reference/sharpmush-help/warn_on_missing/#warn_on_missing) for a line that starts with a function. [UNIMPLEMENTED_COMMAND](/reference/sharpmush-help/unimplemented_command/#unimplemented_command) says a command has not been implemented.
