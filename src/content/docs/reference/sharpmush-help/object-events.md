---
title: "Object Events"
description: "SharpMUSH documentation for Object Events"
sidebar:
  hidden: true
---

## Object Events
- **object\`create** (*objid*, *clone*)
- Triggered on the creation of any object except player. If it was created using `@clone`, then *&lt;clone&gt;* will be a objid. Otherwise *&lt;clone&gt;* will be null.

- **object\`destroy** (*objid*, *name*, *type*, *owner*, *parent*, *zone*)
- Triggered _after_ the object is totally destroyed. Passed arguments are former objid, name, type, owner, etc. Enactor is always #-1, so use former owner.

- **object\`move** (*objid*, *destination*, *origin*, *silent*, *cause*)
- Triggered after the object is moved, `@tel'd`, or otherwise sent to a new location. If *&lt;silent&gt;* is 1, then the object was moved using `@tel/silent`.

- **object\`rename** (*objid*, *name*, *oldname*)
- Triggered when any object is renamed.
    
- **object\`flag** (*objid*, *flag*, *type*, *set*, *change*)
- Triggered when a flag or power which has the "event" restriction is set or cleared. *&lt;type&gt;* is one of FLAG or POWER. *&lt;set&gt;* is 1 if the flag/power is being set, and 0 if it's being cleared. *&lt;change&gt;* is either "SET" or "CLEARED".

### Example
```sharp
&OBJECT`FLAG #9=@cemit Admin=capstr(lcstr(%2)) %1 [lcstr(%4)] on [name(%0)] by %n.
```
