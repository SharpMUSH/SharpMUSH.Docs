---
title: "@sex"
description: "SharpMUSH documentation for @sex"
sidebar:
  hidden: true
---

## @sex
`@sex <player>[=<gender>]`

You can use this command to set yourself or any of your objects to be male, female, neuter, or plural. The SEX attribute is used for pronoun substitution by the MUSH, and anything not recognizable will be treated as neuter.

### Examples
```sharp
> @sex me=Male
> @sex me=Female
> @sex me=Woman
> @sex me=They
> @sex me=Plural
> @sex me=No thank you (silly, but possible)
```

`@sex` always sets the SEX attribute, as it does in PennMUSH. If the game keeps gender in another attribute (the `gender_attr` option), use [@gender](/reference/sharpmush-help/gender-command/#gender) instead.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@gender](/reference/sharpmush-help/gender-command/#gender)
- [@config attribs](/reference/sharpmush-help/config-attribs-command/#config-attribs)
- [GENDER](/reference/sharpmush-help/gender/#gender)
- [SUBJ()](/reference/sharpmush-help/subj-function/#subj)
- [POSS()](/reference/sharpmush-help/poss-function/#poss)
- [APOSS()](/reference/sharpmush-help/aposs-function/#aposs)
- [OBJ()](/reference/sharpmush-help/obj-function/#obj)
- [SEX](/reference/sharpmush-help/gender/#gender)

</nav>

