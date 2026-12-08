---
title: "scenelist()"
description: "SharpMUSH documentation for scenelist()"
sidebar:
  hidden: true
---

## scenelist()

`scenelist([<filter>][, <from>, <to>])`
`scenelist(room[, <room>])`
`scenelist(mine[, <player>])`
`scenelist(shared, <player>[, <player>])`

The ids of the scenes you may see among the first 50 the filter finds, separated by spaces. `<filter>` is one of:

- `recent` (the default, and any word not listed here): every scene but the cancelled ones, latest activity first
- `active`, `finished`: the scenes with that status, latest activity first
- `scheduled`: the scenes waiting to run, soonest first: those with a time that are not active or finished, and every paused one, the paused ones with no time last
- `upcoming`: `scheduled` without the scenes more than an hour past their time that never started
- `room`: every active scene in the room named after it (`here` when there is none), latest activity first
- `mine`, `shared`: the scenes a player is a member of; see [scenelist members](/reference/sharpmush-help/scene-functions/#scenes-by-member)

`<from>` and `<to>` are UTC milliseconds. They limit `active`, `finished`, `scheduled` and `upcoming` to the scenes whose time falls between them, leaving out scenes with no time.

A bound that is not a number is `#-1 BAD ARGUMENT FORMAT TO SCENELIST`.

```sharp
> think scenelist(scheduled, soon)
```

Output: #-1 BAD ARGUMENT FORMAT TO SCENELIST

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions)

</nav>

