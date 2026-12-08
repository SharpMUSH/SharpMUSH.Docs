---
title: "Function List"
description: "SharpMUSH documentation for Function List"
---

<!-- help-article
{
  "corpus": "help",
  "id": "function-list",
  "lookup": "Function List",
  "aliases": ["Function Types"],
  "sections": [
    {"id": "objects", "heading": "Functions for objects and communication", "lookup": "function list objects"},
    {"id": "data", "heading": "Functions for data, text and output", "lookup": "function list data"}
  ]
}
-->
## Function List
Functions are grouped by what they work on. Each topic below covers one group, with some of its functions in brackets.

`@list/functions` lists every function on the game, and `@function` only the global functions the game added with @function.

- [function list objects](/reference/sharpmush-help/function-list/#functions-for-objects-and-communication): attributes, objects, connections, channels, mail and feeds
- [function list data](/reference/sharpmush-help/function-list/#functions-for-data-text-and-output): numbers, lists, strings, time, JSON, SQL, HTML and layout

### Functions for objects and communication

- [Attribute functions](/reference/sharpmush-help/attribute-functions/#attribute-functions): attribute-related manipulations (GET, UFUN)
- [channel functions](/reference/sharpmush-help/channel-functions/#channel-functions): get information about channels (CTITLE, CWHO)
- [Communication functions](/reference/sharpmush-help/communication-functions/#communication-functions): send messages to objects (PEMIT, OEMIT)
- [Connection functions](/reference/sharpmush-help/connection-functions/#connection-functions): get information about a player's connection (CONN)
- [Dbref functions](/reference/sharpmush-help/dbref-functions/#dbref-functions): return dbref info related to objects (LOC, LEXITS)
- [Feed functions](/reference/sharpmush-help/feed-functions/#feed-functions): read the feeds a game's systems run (FEEDMSG, FEEDWHO)
- [Information functions](/reference/sharpmush-help/information-functions/#information-functions): find out something about objects (FLAGS, MONEY)
- [Mail Functions](/reference/sharpmush-help/mail-functions/#mail-functions): manipulate @mail (MAIL, FOLDERSTATS)
- [Page functions](/reference/sharpmush-help/page-functions/#page-functions): read your own page log (PAGERECALL, PAGECONVERSATIONS)
- [Wiki functions](/reference/sharpmush-help/wiki-functions/#wiki-functions): read the shared wiki (WIKI, WIKILIST)

From plugins: [discordlink()](/reference/sharpmush-help/discord-functions/#discordlink), [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions), [scene type functions](/reference/sharpmush-help/scene-type-functions/#scene-type-and-detail-functions), [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions), [world functions](/reference/sharpmush-help/world-functions/#world-functions)

### Functions for data, text and output

- [Bitwise functions](/reference/sharpmush-help/bitwise-functions/#bitwise-functions): manipulation of individual bits of numbers (SHL, BOR)
- [Boolean functions](/reference/sharpmush-help/boolean-functions/#boolean-functions): produce 0 or 1 (false or true) answers (OR, AND)
- [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions): output HTML tags for Pueblo and WebSocket clients
- [JSON FUNCTIONS](/reference/sharpmush-help/json-functions/#json-functions): create and manipulate JSON objects (JSON, JSON_MAP)
- [Layout functions](/reference/sharpmush-help/layout/#layout-functions): boxes, tables, columns and trees the portal draws as layout (BOX, DATATABLE)
- [List functions](/reference/sharpmush-help/list-functions/#list-functions): manipulate lists (REVWORDS, FIRST)
- [Math functions](/reference/sharpmush-help/math-functions/#math-functions): number manipulation, generic or integers only (ADD, DIV)
- [MEDIA FUNCTIONS](/reference/sharpmush-help/media-functions/#media-functions): sounds, pictures and panes, written once for every client (SOUND, IMAGE)
- [Regular expression functions](/reference/sharpmush-help/regular-expression-functions/#regular-expression-functions): Regular expressions (REGMATCH, REGEDIT)
- [SQL functions](/reference/sharpmush-help/sql-functions/#sql-functions): access SQL databases (SQL, SQLESCAPE)
- [String functions](/reference/sharpmush-help/string-functions/#string-functions): string manipulation (ESCAPE, FLIP)
- [Time functions](/reference/sharpmush-help/time-functions/#time-functions): formatting and display of time (TIME, CONVSECS)
- [Utility functions](/reference/sharpmush-help/utility-functions/#utility-functions): general utilities (ISINT, COMP)
- [Vector functions](/reference/sharpmush-help/vector-functions/#vector-functions): arithmetic on lists of numbers as vectors (VADD, VMAG)
