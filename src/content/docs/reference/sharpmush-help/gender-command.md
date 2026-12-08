---
title: "@gender"
description: "SharpMUSH documentation for @gender"
sidebar:
  hidden: true
---

## @gender

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@gender <object>[=<gender>]`

Sets the gender of `<object>` in the attribute the `gender_attr` option names, which is the attribute pronoun substitution reads. That is SEX unless the game has changed it, so on most games `@gender` and `@sex` do the same thing. With no `=`, the attribute is cleared.

`@gender` works exactly like `@sex` and the other `@<attribute>` commands: you must be able to set the attribute on `<object>`, the value is stored as typed, and you are told it was set unless you are QUIET. If `gender_attr` is changed, `@gender` sets the new attribute from then on. `@sex` always sets SEX. `@gender` is a SharpMUSH addition.

```sharp
> @gender me=Female
```
Output: "Yourname/SEX - Set." on a game that keeps gender in SEX, or the name of the attribute `gender_attr` names in its place.

```sharp
> @gender me
```
Output: "Yourname/SEX - Cleared." on a game that keeps gender in SEX.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@sex](/reference/sharpmush-help/sex-command/#sex)
- [@config attribs](/reference/sharpmush-help/config-attribs-command/#config-attribs)
- [GENDER](/reference/sharpmush-help/gender/#gender)
- [SUBJ()](/reference/sharpmush-help/subj-function/#subj)
- [SEX](/reference/sharpmush-help/gender/#gender)

</nav>

