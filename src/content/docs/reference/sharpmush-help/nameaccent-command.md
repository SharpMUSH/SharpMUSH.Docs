---
title: "@nameaccent"
description: "SharpMUSH documentation for @nameaccent"
sidebar:
  hidden: true
---

## @nameaccent
`@nameaccent <object>[=<accent template>]`

When this attribute holds an accent template that is the same length as `<object>`'s @name, it is used to change the object's name in some situations (how it shows up in speech, look, and a few other commands). This allows for accented names without having to use the accented characters directly in a name, which can make it harder for people to type.

The `<accent template>` is explained in [accents](/reference/sharpmush-help/accents/#accents).

If a container has both a @nameaccent and a @nameformat, the @nameformat is used.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [accent()](/reference/sharpmush-help/accent-function/#accent)
- [@nameformat](/reference/sharpmush-help/nameformat-command/#nameformat)
- [ACCNAME()](/reference/sharpmush-help/accname-function/#accname)
- [STRIPACCENTS()](/reference/sharpmush-help/stripaccents-function/#stripaccents)
- [INAME()](/reference/sharpmush-help/iname-function/#iname)
- [@moniker](/reference/sharpmush-help/moniker-command/#moniker)

</nav>

