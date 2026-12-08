---
title: "Gallery Events"
description: "SharpMUSH documentation for Gallery Events"
sidebar:
  hidden: true
---

## Gallery Events
- **gallery\`add** (*objid*, *asset*, *url*, *use*)
- Triggered after an image is added to a character's profile gallery on the web portal. %# is the character who uploaded it, *&lt;objid&gt;* the character whose gallery it is, *&lt;asset&gt;* the stored file's id, *&lt;url&gt;* its site-relative address, and *&lt;use&gt;* one of gallery, avatar or banner: what it was uploaded as.

- **gallery\`report** (*objid*, *asset*, *url*, *reason*, *caption*)
- Triggered when someone signed in to the web portal reports a gallery image. %# is the reporter's character, *&lt;objid&gt;* the character whose gallery holds the image, *&lt;reason&gt;* what the reporter wrote, and *&lt;caption&gt;* the image's caption, empty when it has none. SharpMUSH keeps no report of its own: the handler decides what one does. The portal offers Report only while the event handler has GALLERY\`REPORT or a package's attribute under it; the bundled jobs package sets GALLERY\`REPORT\`JOBS, which files a job. *&lt;reason&gt;* is the reporter's own text, so use it as text and never evaluate it.

### Example
```sharp
&GALLERY`ADD #9=@wizwall/emit New picture for [name(%<objid>)]: %<url> as %<use>
```

See [gallery](/reference/sharpmush-help/gallery/#gallery).
