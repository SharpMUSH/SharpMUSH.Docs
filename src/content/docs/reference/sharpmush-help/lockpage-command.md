---
title: "@lock/page"
description: "SharpMUSH documentation for @lock/page"
sidebar:
  hidden: true
---

## @lock/page

### Page Lock
For players, things and rooms, you must pass this lock to page or @pemit to the object, or @remit inside it. Meaningless for exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [failure](/reference/sharpmush-help/failure/#failure)
- [@haven](/reference/sharpmush-help/haven-command/#haven)

</nav>


### Speech Lock
Controls who can speak (via say, pose, @*emit or teach) inside an object. Meaningless for exits.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [failure](/reference/sharpmush-help/failure/#failure)

</nav>


### Mail Lock
Controls who can send @mail to this object.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL](/reference/sharpmush-help/mail/#mail)
- [failure](/reference/sharpmush-help/failure/#failure)

</nav>


### Mailforward Lock
Controls who can forward @mail to this object via @mailforward.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL](/reference/sharpmush-help/mail/#mail)
- [@LOCK/FOLLOW](/reference/sharpmush-help/lockfollow-command/#lockfollow)

</nav>


### Interact Lock
Controls whose indirect speech you'll hear (from say, pose, channels, @emit, etc). Does not block sound directed specifically at you, such as page, whisper, @pemit, etc; use @lock/page for those. **Note**: if sound is blocked by the interact lock, the speaker will not be informed.
