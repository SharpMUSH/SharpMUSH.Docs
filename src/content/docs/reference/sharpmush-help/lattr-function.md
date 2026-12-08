---
title: "lattr()"
description: "SharpMUSH documentation for lattr()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "lattr-function",
  "lookup": "lattr()",
  "since": "0.9.0",
  "aliases": ["lattrp()", "reglattr()", "reglattrp()"],
  "sections": [
    {"id": "rhost", "heading": "RhostMUSH arguments", "lookup": "lattr rhost"}
  ]
}
-->
## lattr()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`lattr(<object>[/<attribute pattern>][, <output separator>])`<br>
`lattrp(<object>[/<attribute pattern>][, <output separator>])`<br>
`lattr(<object>[/<pattern>][, <target>[, <type>[, <flags>[, <regexp>[, <tree>]]]]])`<br>
`lattrp(<object>[/<pattern>][, <target>[, <type>[, <flags>[, <regexp>[, <tree>]]]]])`<br>
`reglattr(<object>[/<regexp>][, <output separator>])`<br>
`reglattrp(<object>[/<regexp>][, <output separator>])`

lattr() returns a list of all the attributes on `<object>` which you can see, and which match the wildcard `<attribute pattern>`. If no `<attribute pattern>` is given, it defaults to "*". Note that this does not include branches in attribute trees; you must use the "**" wildcard to include those.

The resulting list will be separated by `<output separator>`, or a space if no separator is given.

reglattr() returns attributes whose names match the regexp `<regexp>`. The match is not case-sensitive (as attribute names are always upper-case), and the `` ` `` branch separator has no special meaning in the pattern.

lattrp() and reglattrp() also include attributes inherited from parents. `<object>` can be an account's `#acct:<key>`, as in `lattr(account(me))`; see [accounts attributes](/reference/sharpmush-help/accounts/#account-attributes).

When returning large numbers of attributes, the results may be truncated due to buffer limits. In these cases, you can use nattr() and xattr() to retrieve the results in smaller pieces.

- [lattr rhost](/reference/sharpmush-help/lattr-function/#rhostmush-arguments): the arguments lattr() takes with rhost_lattr on

### RhostMUSH arguments

With the `rhost_lattr` option on, lattr() and lattrp() take RhostMUSH's arguments instead of an output separator: `lattr(<object>[/<pattern>][, <target>[, <type>[, <flags>[, <regexp>[, <tree>]]]]])`. This form comes from RhostMUSH; see [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config) for what each argument does.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [NATTR()](/reference/sharpmush-help/nattr-function/#nattr)
- [XATTR()](/reference/sharpmush-help/xattr-function/#xattr)
- [HASATTR()](/reference/sharpmush-help/hasattr-function/#hasattr)
- [examine](/reference/sharpmush-help/examine/#examine)
- [accounts attributes](/reference/sharpmush-help/accounts/#account-attributes)
- [GREP()](/reference/sharpmush-help/grep-function/#grep)
- [WILDCARDS](/reference/sharpmush-help/wildcards/#wildcards)
- [LATTRCMDS()](/reference/sharpmush-help/lattrcmds-function/#lattrcmds)
- [REGLATTRI()](/reference/sharpmush-help/reglattri-function/#reglattri)

</nav>

