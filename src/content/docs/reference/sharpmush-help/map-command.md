---
title: "@map"
description: "SharpMUSH documentation for @map"
sidebar:
  hidden: true
---

## @map

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@map[/<switches>] <object>[/<attribute>]=<list>`

Runs an attribute once for each element of `<list>`, as [@dolist](/reference/sharpmush-help/dolist-command/#dolist) does, but passing the element as `%0` rather than substituting it into the command text. The attribute is named as `<object>/<attribute>`.

With `/inline` or `/inplace`, `@map` outputs what the last command it ran output; queued, it outputs nothing. See [command output](/reference/sharpmush-help/command-output/#command-output).

Switches are the queue-control set shared with [@dolist](/reference/sharpmush-help/dolist-command/#dolist) and [@include](/reference/sharpmush-help/include-command/#include): `/inline`, `/inplace`, `/localize`, `/clearregs`, `/nobreak`, `/notify` and `/delimit`.

`@map/then <object>/<attribute>=<list>,<afterwards>` runs the action list after the last comma once after every run of the attribute, with the number of elements in %0, as [@dolist then](/reference/sharpmush-help/dolist-command/#running-something-afterwards) does.

This is a SharpMUSH command; PennMUSH spells the same idea with [@dolist](/reference/sharpmush-help/dolist-command/#dolist) and [MAP()](/reference/sharpmush-help/map-function/#map).


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@dolist](/reference/sharpmush-help/dolist-command/#dolist)
- [@include](/reference/sharpmush-help/include-command/#include)
- [MAP()](/reference/sharpmush-help/map-function/#map)
- [@queue](/reference/sharpmush-help/queuecontrol/#queue)

</nav>

