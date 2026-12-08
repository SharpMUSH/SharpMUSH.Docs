---
title: "timezone()"
description: "SharpMUSH documentation for timezone()"
sidebar:
  hidden: true
---

## timezone()

<p class="help-since">Since SharpMUSH 1.1.1</p>

`timezone(<object>)`

  Returns the time zone time(`<object>`) uses, as its TZ attribute names it: the object's own TZ, or, for a player with none, the TZ of the player's account. It reads TZ as get() does. It returns nothing when neither has a TZ, which is when time() uses the server's zone. `<object>` may also be an account, `#acct:<key>`.

  A TZ that is not visual is read only by those who may examine its holder. To anyone else timezone() returns #-1 NO PERMISSION TO GET ATTRIBUTE, and time() uses the server's zone. A player whose own TZ you may not read does not show you the account's either.

  Example, for a player whose account keeps the zone:
```sharp
think timezone(*Ariel)
Europe/Paris
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [time()](/reference/sharpmush-help/time-function/#time)
- [timezones](/reference/sharpmush-help/timezones/#timezones)
- [accounts attributes](/reference/sharpmush-help/accounts/#account-attributes)

</nav>

