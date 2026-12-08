---
title: "Channel Events"
description: "SharpMUSH documentation for Channel Events"
sidebar:
  hidden: true
---

## Channel Events
- **channel\`message** (*channel*, *speaker*, *style*, *name*, *message*, *recipients*, *time*, *id*, *picture*)
- Triggered after a channel line has been delivered. *&lt;recipients&gt;* is the objids of exactly the members it was delivered to: a member who has gagged the channel, one the speaker may not be heard by, one whose `@chatformat` silenced the line, and a muted member's copy of a connect or disconnect line are not among them. Nobody received it, nothing is triggered. *&lt;style&gt;* is one of say, pose, semipose, emit or presence (a connect or disconnect line). *&lt;name&gt;* and *&lt;message&gt;* keep their colour, as the channel's mogrifier left them. *&lt;speaker&gt;* is empty for a line with no speaker, and both it and *&lt;name&gt;* are empty for an `@cemit` line, which does not name its emitter (%# is still the emitter). *&lt;time&gt;* is milliseconds since 1970. *&lt;id&gt;* is the line's id, the one `@channel/recall`'s buffer holds it under (and the web portal reads it back by); ids rise with time, so a later line has a larger one. *&lt;picture&gt;* is the picture the line was sent with, `cemit()`'s fourth argument: a character's objid or an https image URL, or empty.

- **channel\`who** (*channel*, *member*, *name*, *change*, *viewers*, *cause*)
- Triggered when a member comes onto or goes off a channel's member list, as `@channel/who` lists it: a thing always, a player while connected, and a member hiding on the channel only to a viewer who may see hidden members. *&lt;viewers&gt;* is the objids of the connected player members whose view of the list changed, and *on* or *off* is what changed for them; a change seen differently by different members (someone starting `@channel/hide`) triggers once for each. *&lt;cause&gt;* is one of connect, disconnect (the last connection closing), join, leave or status (hiding or no longer hiding). %# is the member.
