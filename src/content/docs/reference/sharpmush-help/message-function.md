---
title: "message()"
description: "SharpMUSH documentation for message()"
sidebar:
  hidden: true
---

## message()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`message(<recipients>, <message>, [<object>/]<attribute>[, <arg0>[, ... , <arg9>][, <switches>]])`

  message() is the function form of @message/silent, and sends a message, formatted through an attribute, to a list of objects. See [@message](/reference/sharpmush-help/message-command/#message) for more information.

  `<switches>` is a space-separated list of one or more of "nospoof", "spoof", "oemit", "remit", "say", "pose", "semipose" and "emit", and makes message() behaviour as per @message/`<switches>`. For backwards-compatability reasons, all ten `<arg>` arguments must be given (even if empty) to use `<switches>`.

  Examples:
```sharp
&formatter #123
think message(me, Default> foo bar baz, #123/formatter, foo bar baz)
Foo Bar Baz
&formatter #123=Formatted> [iter(%0,capstr(%i0))]
think message(me, Default> foo bar baz, #123/formatter, foo bar baz)
Formatted> Foo Bar Baz
```

  > think message(here, default, #123/formatter, backwards compatability is annoying sometimes,,,,,,,,,,remit)<br>
  Formatted> Backwards Compatability Is Annoying Sometimes


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@message](/reference/sharpmush-help/message-command/#message)
- [OEMIT()](/reference/sharpmush-help/oemit-function/#oemit)
- [REMIT()](/reference/sharpmush-help/remit-function/#remit)
- [speak()](/reference/sharpmush-help/speak/#speak)

</nav>

