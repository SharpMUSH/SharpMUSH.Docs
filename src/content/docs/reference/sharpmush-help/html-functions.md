---
title: "HTML Functions"
description: "SharpMUSH documentation for HTML Functions"
sidebar:
  hidden: true
---

## HTML Functions

HTML Functions are used to output HTML tags to HTML capable users: Pueblo and MXP clients, and the web portal. These tags will be stripped by the system for anything non-HTML related.

|                    |                    |                    |                    |
|--------------------|--------------------|--------------------|--------------------|
| [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)        | [CMDMENU()](/reference/sharpmush-help/cmdmenu-function/#cmdmenu)        | [ENDTAG()](/reference/sharpmush-help/endtag-function/#endtag)         | [HTML()](/reference/sharpmush-help/html-function/#html)           |
| [LCMDMENU()](/reference/sharpmush-help/lcmdmenu-function/#lcmdmenu)       | [TAG()](/reference/sharpmush-help/tag-function/#tag)            | [TAGWRAP()](/reference/sharpmush-help/tagwrap-function/#tagwrap)        | [WSHTML()](/reference/sharpmush-help/wshtml-function/#wshtml)         |
| [WSJSON()](/reference/sharpmush-help/wsjson-function/#wsjson)         |                    |                    |                    |

Things a client may have that are not tags (a sound, a picture, a pane, a screen to clear) are written once and rendered by each client in its own way. See [MEDIA FUNCTIONS](/reference/sharpmush-help/media-functions/#media-functions).

### Examples
```sharp
> say tagwrap(a,href="https://sharpmush.com",SharpMUSH)
> say cmdlink(Who is online?,+who)
> say wshtml(<a href="https://sharpmush.com">SharpMUSH</a>)
```

Mortals are restricted in the tags they may use. Most standard HTML tags are ok; the SEND and XCH_CMD parameters can only be sent by Wizards or those with the Send_OOB @power. cmdlink() is open to everyone.
