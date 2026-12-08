---
title: "Media Functions"
description: "SharpMUSH documentation for Media Functions"
sidebar:
  hidden: true
---

## Media Functions

Sounds, pictures, panes and the rest are said once, and each client is told about them in the way that client has. An MXP client gets MXP's elements, a Pueblo client its `xch_` ones, the web portal an HTML element it can act on, and a plain telnet client either nothing or the words that stand in for what it cannot show.

|                 |                 |                 |                 |
|-----------------|-----------------|-----------------|-----------------|
| [CLEARSCREEN()](/reference/sharpmush-help/clearscreen-function/#clearscreen) | [EXPIRELINKS()](/reference/sharpmush-help/expirelinks-function/#expirelinks) | [FIGURE()](/reference/sharpmush-help/figure-function/#figure)      | [IMAGE()](/reference/sharpmush-help/image-function/#image)       |
| [MUSIC()](/reference/sharpmush-help/music-function/#music)       | [PANE()](/reference/sharpmush-help/pane-function/#pane)        | [PREFETCH()](/reference/sharpmush-help/prefetch-function/#prefetch)    | [PREFORMAT()](/reference/sharpmush-help/preformat-function/#preformat)   |
| [SOUND()](/reference/sharpmush-help/sound-function/#sound)       | [STOPSOUND()](/reference/sharpmush-help/stopsound-function/#stopsound)   |                 |                 |

figure() is a picture with text art and text flowing round it; it is described with the [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions).

None of them leaves anything in the plain text, so `strlen()` and listen patterns see what they saw before, except where a function stands words in for what a client cannot show, such as a picture's description.

All but preformat() need a Wizard or the Send_OOB @power: they make a client fetch a file, play it, or clear what the player is looking at. Laying text out does not, so preformat() is open to anyone. image() and figure() also accept the Send_Image @power, which allows pictures and nothing else; the approved role holds it, so an approved character can show a picture in a pose or a description.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions)

</nav>

