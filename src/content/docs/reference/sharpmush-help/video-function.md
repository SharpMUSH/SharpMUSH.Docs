---
title: "video()"
description: "SharpMUSH documentation for video()"
sidebar:
  hidden: true
---

## video()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`video(<address>[, <options>])`

A clip. The portal plays it with controls, never by itself; every other client gets its caption and address after a play mark (`Season trailer: https://...`), and a screen reader its caption. It needs what [IMAGE()](/reference/sharpmush-help/image-function/#image) needs, and a host `image_hosts` refuses is written as words.

Options (the last argument, which may be empty):
- `"caption":"<text>"` - what the clip is.
- `"poster":"<address>"` - a picture shown before it plays.
- `"width":<n>` - see [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).
- `"class":"<names>"` and `"id":"<name>"` - see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).
