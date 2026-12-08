---
title: "@inprefix"
description: "SharpMUSH documentation for @inprefix"
sidebar:
  hidden: true
---

## @inprefix
`@inprefix <object>[=<message>]`

When an object has an @listen, any string it hears which is propagated to its contents will be prefixed with `<message>`. Useful for vehicles, etc, which have an @listen of "*".

### Example
```sharp
> @create Vehicle
Created: Object #103.
> @create Test
Created: Object #104.
> @inprefix Vehicle=From outside,
> @listen Vehicle=*
> enter Vehicle
> @force #104=:bounces.
From outside, Test bounces.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@prefix](/reference/sharpmush-help/prefix-command/#prefix)
- [@listen](/reference/sharpmush-help/listen-command/#listen)
- [@infilter](/reference/sharpmush-help/infilter-command/#infilter)

</nav>

