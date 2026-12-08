---
title: "Regexp Examples"
description: "SharpMUSH documentation for Regexp Examples"
sidebar:
  hidden: true
---

## Regexp Examples
  The regexp pattern '.' is equivalent to the wildcard '?'; it matches one and only one of an arbitrary character.

  The regexp pattern '.*' is equivalent to the wildcard '*'; it matches zero or more arbitrary characters. To match one or more arbitrary characters, the regexp pattern is '.+'.

  To match a string of numbers, use:       `[0-9]+`    or `\d+`<br>
  To match a string of letters only, use:  `[A-Za-z]+` or `\w+`

  See [regexp syntax](/reference/sharpmush-help/regexp-syntax/#regular-expression-syntax)
