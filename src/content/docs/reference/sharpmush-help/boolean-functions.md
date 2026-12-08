---
title: "Boolean Functions"
description: "SharpMUSH documentation for Boolean Functions"
sidebar:
  hidden: true
---

## Boolean Functions
  Boolean functions all return 0 or 1 as an answer.

  Your MUSH may be configured to use traditional SharpMUSH booleans, in which case non-zero numbers, non-negative db#'s, and strings are all considered "true" when passed to these functions. Alternatively, your MUSH may be using TinyMUSH 2.2 booleans, in which case only non-zero numbers are "true". Check @config tiny_booleans.

|              |              |              |              |
|--------------|--------------|--------------|--------------|
| [AND()](/reference/sharpmush-help/and-function/#and)      | [ANDBOOL()](/reference/sharpmush-help/andbool-function/#andbool)  | [CAND()](/reference/sharpmush-help/and-function/#and)     | [CANDBOOL()](/reference/sharpmush-help/andbool-function/#andbool) |
| [COR()](/reference/sharpmush-help/or-function/#or)      | [CORBOOL()](/reference/sharpmush-help/andbool-function/#andbool)  | [EQ()](/reference/sharpmush-help/eq-function/#eq)       | [GT()](/reference/sharpmush-help/gt-function/#gt)       |
| [GTE()](/reference/sharpmush-help/gte-function/#gte)      | [LAND()](/reference/sharpmush-help/land-function/#land)     | [LNOR()](/reference/sharpmush-help/land-function/#land)     | [LOR()](/reference/sharpmush-help/land-function/#land)      |
| [LT()](/reference/sharpmush-help/lt-function/#lt)       | [LTE()](/reference/sharpmush-help/lte-function/#lte)      | [LXNOR()](/reference/sharpmush-help/land-function/#land)    | [LXOR()](/reference/sharpmush-help/land-function/#land)     |
| [NAND()](/reference/sharpmush-help/nand-function/#nand)     | [NEQ()](/reference/sharpmush-help/neq-function/#neq)      | [NOR()](/reference/sharpmush-help/nor-function/#nor)      | [NOT()](/reference/sharpmush-help/not-function/#not)      |
| [OR()](/reference/sharpmush-help/or-function/#or)       | [ORBOOL()](/reference/sharpmush-help/andbool-function/#andbool)   | [T()](/reference/sharpmush-help/t-function/#t)        | [XOR()](/reference/sharpmush-help/xor-function/#xor)      |

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [boolean values](/reference/sharpmush-help/boolean-values/#boolean-values)
- [@config](/reference/sharpmush-help/config-command/#config)

</nav>

