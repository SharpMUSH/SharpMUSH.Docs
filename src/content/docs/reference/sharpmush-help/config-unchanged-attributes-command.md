---
title: "@config unchanged attributes"
description: "SharpMUSH documentation for @config unchanged attributes"
sidebar:
  hidden: true
---

## @config unchanged attributes
`skip_unchanged_attrs=<boolean>`: When an attribute is set to the value it already has, skip saving it? Default: yes.

This saves disk writes when code sets the same values over and over, such as a clock that runs every minute. It covers every command and function that sets an attribute, and they print what they usually do.

mtime() and msecs() give the time the value last changed, for the attribute and for its object. In PennMUSH every set counts. Turn the option off if your code uses them to see when something last ran.

An attribute is still saved when:

- its colours or other markup change, even if the words are the same
- the set gives it a new owner
- it is watched with `@attribute/watch`, which runs on every set
- cache() sets it, because its time is the age of the stored answer

```sharp
> &WEATHER here=Rain
> think msecs(here/WEATHER,ms)
> &WEATHER here=Rain
> think msecs(here/WEATHER,ms)
```
Output: both think lines show the same time, because the second set saved nothing.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@config attribs](/reference/sharpmush-help/config-attribs-command/#config-attribs)
- [mtime()](/reference/sharpmush-help/mtime-function/#mtime)
- [cache()](/reference/sharpmush-help/cache-function/#cache)

</nav>

