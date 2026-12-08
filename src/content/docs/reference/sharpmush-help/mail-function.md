---
title: "mail()"
description: "SharpMUSH documentation for mail()"
sidebar:
  hidden: true
---

## mail()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `mail()`
- `mail(<player name>)`
- `mail([<folder #>:]<mail message #>)`
- `mail(<player>, [<folder #>:]<mail message #>)`

Without arguments, mail() returns the number of messages in all the player's mail folders. With a player name argument, mail() returns the number of read, unread, and cleared messages *&lt;player&gt;* has in all folders. Only Wizards can use this on other players.

When given numeric arguments, mail() returns the text of the corresponding message in the current folder. The message number may also be prefaced by the folder number and a colon, to indicate a message in a different folder.

### Example
```sharp
> think mail(3:2)
(text of the second message in the player's third folder)
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [maillist()](/reference/sharpmush-help/maillist-function/#maillist)
- [mailfrom()](/reference/sharpmush-help/mailfrom-function/#mailfrom)
- [TinyMUX Mail Functions](/reference/sharpmush-help/mux-mail-functions/#tinymux-mail-functions)

</nav>

