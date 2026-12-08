---
title: "@lock/use"
description: "SharpMUSH documentation for @lock/use"
sidebar:
  hidden: true
---

## @lock/use

### Use Lock
For players, things and rooms, this lock controls who may "use" the object. You must also pass an object's Use lock to trigger $-commands or ^-listens on it (as well as the Command/Listen lock; see below). When an object is used as a Channel Mogrifier, only players who pass the object's Use lock will have their speech on the channel mogrified. Has no meaning for exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@ause](/reference/sharpmush-help/ause-command/#ause)
- [@aufail](/reference/sharpmush-help/aufail-command/#aufail)
- [use](/reference/sharpmush-help/use/#use)
- [$-commands](/reference/sharpmush-help/commands/#-commands)
- [listening listen patterns](/reference/sharpmush-help/listening/#listen-patterns)
- [@CHANNEL ADMIN](/reference/sharpmush-help/channel-admin-command/#channel-admin)

</nav>


### Command Lock
For players, things and rooms, you must pass this lock (as well as the Use lock) to trigger $-commands on the object. Meaningless for exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [$-commands](/reference/sharpmush-help/commands/#-commands)
- [failure](/reference/sharpmush-help/failure/#failure)

</nav>


### Listen Lock
For players, things and rooms, you must pass this lock (as well as the Use lock) to trigger ^-listen patterns on the object when it's set MONITOR. Meaningless for exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [listening listen patterns](/reference/sharpmush-help/listening/#listen-patterns)

</nav>

