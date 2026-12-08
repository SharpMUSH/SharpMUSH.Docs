---
title: "mailsend()"
description: "SharpMUSH documentation for mailsend()"
sidebar:
  hidden: true
---

## mailsend()

<p class="help-since">Since SharpMUSH 0.9.0</p>


- `mailsend(<player>,[<subject>/]<message>)`
- `mailsend(<players>,<subject>,<message>)`

This function sends a message to a player, just like @mail/send. It returns nothing if successful, or an error message. The three-argument form is TinyMUX's: the subject is given apart, and it returns 1 once the mail is delivered.
