---
title: "Gender"
description: "SharpMUSH documentation for Gender"
sidebar:
  hidden: true
---

## Gender
  Gender on a MUSH is entirely up to you. You can set yourself (or any of your objects) to be male, female, neuter, or plural. If whatever is in the SEX attribute is not recognizable, the MUSH will assume the object is plural (they/them). Setting a gender attribute will enable pronoun substitution by the MUSH. The SEX attribute is visual to anyone who wants to see it.

  The `obj()`, `subj()`, `poss()` and `aposs()` functions return different pronouns for an object based on its `@sex`, and the %o, %s, %p and %a substitutions return the same pronouns for the enactor.

  Only the first letter of the SEX attribute counts, in upper or lower case: M is male (he, him, his, his), F or W is female (she, her, her, hers), and T or P is plural (they, them, their, theirs). So `male`, `m`, `Female`, `woman` and `plural` all work. Anything else, or no SEX attribute at all, also gives they, them, their and theirs; PennMUSH gives it, it, its and its there.

  A game can keep gender in another attribute with the `gender_attr` option (see [@config attribs](/reference/sharpmush-help/config-attribs-command/#config-attribs)); pronouns then read that attribute instead of SEX. `@gender` sets whichever attribute that is, while `@sex` always sets SEX.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@gender](/reference/sharpmush-help/gender-command/#gender)
- [@sex](/reference/sharpmush-help/sex-command/#sex)
- [%](/reference/sharpmush-help/substitutions/#substitutions)

</nav>

