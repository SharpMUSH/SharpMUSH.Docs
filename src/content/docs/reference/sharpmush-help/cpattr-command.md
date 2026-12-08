---
title: "@cpattr"
description: "SharpMUSH documentation for @cpattr"
---

<!-- help-article
{
  "corpus": "help",
  "id": "cpattr-command",
  "lookup": "@cpattr",
  "since": "0.9.0",
  "aliases": ["@mvattr"],
  "sections": [
    {"id": "examples", "heading": "Examples", "lookup": "@cpattr examples"},
    {"id": "patterns", "heading": "Copying by pattern", "lookup": "@cpattr patterns"}
  ]
}
-->
## @cpattr

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@cpattr[/noflagcopy][/clear] <obj>/<attr>=<obj1>[/<attr1>][, ..., <objN>[/<attrN>]]`<br>
`@mvattr[/noflagcopy] <obj>/<attr>=<obj1>[/<attr1>][, ..., <objN>[/<attrN>]]`<br>
`@cpattr[/noflagcopy][/clear] <obj>/<attribute pattern>=<obj1>[, ..., <objN>]`<br>
`@mvattr[/noflagcopy] <obj>/<attribute pattern>=<obj1>[, ..., <objN>]`

@cpattr copies the `<attr>` attribute from `<obj>` to `<obj1>` (and any other objects given). By default, the new attributes will have the same name as the original, but you can specify a different name to be used on each object if you wish.

@mvattr works the same, but also attempts to remove the original attribute after copying it. `@cpattr/clear` does the same as @mvattr.

Attribute flags are copied as well, unless the `/noflagcopy` switch is given. This is recommended when copying from a non-standard attribute to a standard one. The `/convert` switch is accepted and changes nothing.

- [@cpattr examples](/reference/sharpmush-help/cpattr-command/#examples): copying one attribute to several objects and names
- [@cpattr patterns](/reference/sharpmush-help/cpattr-command/#copying-by-pattern): copying every attribute that matches a wildcard

### Examples

```sharp
> @cpattr box/test=box/test1, cube/random, tribble/describe
```
would check the object "box" for an attribute named TEST and then copy it to the attributes TEST1 on "box", RANDOM on the object named "cube", and DESCRIBE on the object named "tribble".
```sharp
> @cpattr box/test=cube
```
would copy the TEST attribute from "box" to TEST on "cube".

### Copying by pattern

When `<attr>` is a wildcard pattern (see [wildcards](/reference/sharpmush-help/wildcards/#wildcards)), every attribute of `<obj>`'s own that matches it and that you can see is copied, each under its own name, so each destination names only an object. PennMUSH copies one attribute at a time; patterns are a SharpMUSH addition.
```sharp
> @cpattr box/CMD`**=cube
```
Output: one "Attribute &lt;name&gt; copied to 1 destination." line for each attribute under CMD on "box". Each copy on "cube" has the same name as its original.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [attributes](/reference/sharpmush-help/attributes/#attributes)
- [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes)
- [@set](/reference/sharpmush-help/set-command/#set)
- [@clone](/reference/sharpmush-help/clone-command/#clone)

</nav>

