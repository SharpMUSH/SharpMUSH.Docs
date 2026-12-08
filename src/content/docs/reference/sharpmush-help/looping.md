---
title: "Looping"
description: "SharpMUSH documentation for Looping"
sidebar:
  hidden: true
---

## Looping
  Looping in an object can have its good parts and its bad parts. The good part is when you activate part of a program multiple times to exhaustively perform an operation. This can be done like this:

  ```sharp
    &PART1 object=<action list> ; @trigger me/PART2
    &PART2 object=@select <test for being done>=<false>,@trigger me/PART1
  ```
  Looping can be a problem when it goes on without stopping. The `@ps` command can be used to see if you are looping. Beware! A looping machine that isn't `@halt`'d keeps running while you are away from the mush.

  The `@retry` and `@include` commands, and %= substitution, can also be useful for building code which needs to loop.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@ps](/reference/sharpmush-help/ps-command/#ps)
- [HALTED](/reference/sharpmush-help/halt/#halt)
- [COSTS](/reference/sharpmush-help/costs/#costs)
- [@trigger](/reference/sharpmush-help/trigger-command/#trigger)
- [@retry](/reference/sharpmush-help/retry-command/#retry)
- [substitutions](/reference/sharpmush-help/substitutions/#substitutions)
- [queue](/reference/sharpmush-help/queue/#queue)

</nav>

