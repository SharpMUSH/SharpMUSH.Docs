---
title: "Mail Folders"
description: "SharpMUSH documentation for Mail Folders"
sidebar:
  hidden: true
---

## Mail Folders

The MUSH mail system allows each player 16 folders, numbered from 0 to 15. Mail can only be in 1 folder at a time. Folder 0 is the "inbox" where new mail is received. Most @mail commands operate on only the current folder.

- `@mail/folder`
* This commands lists all folders which contain mail, telling how many messages are in each, and what the current folder is. See [MAIL-LINKS](/reference/sharpmush-help/mail-links/#mail-links) for its links.

- `@mail/folder <folder#|foldername>`
* This command sets your current folder to *<folder#>*.

- `@mail/folder <folder#> = <foldername>`
* This command gives *<folder#>* a name.

- `@mail/unfolder <folder#|foldername>`
* This command removes a folder's name

- `@mail/file <msg-list>=<folder#|foldername>`
* This command moves all messages in *&lt;msg-list&gt;* from the current folder to a new folder, *<folder#>*.
* A name none of your folders has yet makes a new folder of that name, with the lowest folder number not in use.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@MAILFILTER](/reference/sharpmush-help/mailfilter-command/#mailfilter)

</nav>

