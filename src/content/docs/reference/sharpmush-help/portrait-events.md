---
title: "Portrait Events"
description: "SharpMUSH documentation for Portrait Events"
sidebar:
  hidden: true
---

## Portrait Events
While "gallery_portrait_approval" is on, a player's new portrait waits for staff (see [gallery portraits](/reference/sharpmush-help/gallery/#portrait-approval)).

- **gallery\`submit** (*objid*, *asset*, *url*)
- Triggered when a player asks for an image to be their character's portrait while "gallery_portrait_approval" is on. %# is the player who asked, *&lt;objid&gt;* is the character, and *&lt;asset&gt;* and *&lt;url&gt;* name the image waiting for staff. Staff decide it at `/admin/portraits` on the portal.

- **gallery\`portrait** (*objid*, *action*, *asset*, *url*)
- Triggered when staff decide a character's portrait on the web portal. %# is the staff member. *&lt;action&gt;* is approve (the image becomes the portrait and is marked official art), decline (the waiting image stays in the gallery and is not the portrait) or clear (no portrait; *&lt;asset&gt;* and *&lt;url&gt;* are empty).

### Example
```sharp
> &GALLERY`SUBMIT #9=@wizwall/emit [name(%<objid>)] asked for a new portrait: %<url>
```

See [gallery portraits](/reference/sharpmush-help/gallery/#portrait-approval).
