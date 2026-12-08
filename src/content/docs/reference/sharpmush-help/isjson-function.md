---
title: "isjson()"
description: "SharpMUSH documentation for isjson()"
sidebar:
  hidden: true
---

## isjson()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`isjson(<text>[, <type>])`

  This function returns 1 if its argument is valid JSON, 0 if not. With a `<type>` it also asks what the JSON is: `string`, `number`, `object`, `array`, `true`, `false`, `null` or `boolean`. Any other type returns `#-1 UNKNOWN JSON TYPE`.

  Examples:
```sharp
think isjson(1)
1
think isjson(true)
1
think isjson(unquoted)
0
think isjson("quoted")
1
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [json()](/reference/sharpmush-help/json-function/#json)

</nav>

