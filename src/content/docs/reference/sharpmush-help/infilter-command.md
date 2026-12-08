---
title: "@infilter"
description: "SharpMUSH documentation for @infilter"
sidebar:
  hidden: true
---

## @infilter
`@infilter <object>[=<pattern 1>[, <pattern 2>[, ..., <pattern N>]]]`

@infilter is meant to be used on objects that have an @listen of "*" (ie, objects that listen to everything, which is commonly used for things like chairs so that someone inside the object can hear everything said/done outside it). @infilter filters out any messages that match one of the patterns and prevents those inside the object from hearing them. It does not stop the @ahear of the listening object from being triggered by things that match the @listen.

Sounds are only forwarded if the speaker also passes `<object>`'s @lock/infilter, which receives the sound heard as %0.

For an explanation of infilter patterns, see the help for "@filter".


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@filter](/reference/sharpmush-help/filter-command/#filter)
- [@listen](/reference/sharpmush-help/listen-command/#listen)
- [@inprefix](/reference/sharpmush-help/inprefix-command/#inprefix)
- [AUDIBLE](/reference/sharpmush-help/audible/#audible)
- [listening](/reference/sharpmush-help/listening/#listening)
- [@lock/infilter](/reference/sharpmush-help/lockfilter-command/#lockfilter)

</nav>

