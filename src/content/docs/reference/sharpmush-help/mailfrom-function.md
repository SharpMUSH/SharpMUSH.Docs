---
title: "mailfrom()"
description: "SharpMUSH documentation for mailfrom()"
sidebar:
  hidden: true
---

## mailfrom()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `mailfrom([<player>, ][<folder #>:]<mail message #>)`
- `mailtime([<player>, ][<folder #>:]<mail message #>)`
- `mailstatus([<player>, ][<folder #>:]<mail message #>)`
- `mailsubject([<player>, ][<folder #>:]<mail message #>)`

* mailfrom() returns the dbref number of the sender of a mail message.
* mailtime() is similar, but returns the time the mail was sent.
* mailsubject() is similar, but returns the subject of the message.
* mailstatus() returns the mail's status characters (as per @mail/list).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [MAIL](/reference/sharpmush-help/mail/#mail)
- [maillist()](/reference/sharpmush-help/maillist-function/#maillist)

</nav>

