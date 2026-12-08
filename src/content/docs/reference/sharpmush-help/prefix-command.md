---
title: "@prefix"
description: "SharpMUSH documentation for @prefix"
sidebar:
  hidden: true
---

## @prefix
`@prefix <object>[=<message>]`

This attribute is meant to be used with the AUDIBLE flag. It is evaluated, with %0 the message, and prepended to the sound an AUDIBLE object passes on to its @forwardlist; without one, the sound starts "From `<object>`, ". SharpMUSH does not propagate sound through AUDIBLE exits yet, so @prefix is not used for them.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@inprefix](/reference/sharpmush-help/inprefix-command/#inprefix)
- [AUDIBLE](/reference/sharpmush-help/audible/#audible)
- [@listen](/reference/sharpmush-help/listen-command/#listen)

</nav>

