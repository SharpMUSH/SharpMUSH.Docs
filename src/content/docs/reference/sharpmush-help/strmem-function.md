---
title: "strmem()"
description: "SharpMUSH documentation for strmem()"
sidebar:
  hidden: true
---

## strmem()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`strmem(<string>)`

  Returns how many bytes `<string>` takes in UTF-8, without markup. For plain ASCII text it is the same as strlen(); a character outside ASCII takes 2 to 4 bytes.

  Examples:
```sharp
think strmem(This is a test)
14
think strmem(chr(233))
2
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRLEN()](/reference/sharpmush-help/strlen-function/#strlen)

</nav>

