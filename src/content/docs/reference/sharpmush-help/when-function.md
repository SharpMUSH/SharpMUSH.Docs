---
title: "when()"
description: "SharpMUSH documentation for when()"
sidebar:
  hidden: true
---

## when()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`when(<time>[, <zone>[, <style>[, <format>[, <ahead>[, <past>]]]]])`

A moment, which each reader sees in their own time zone: the portal in the browser's, a telnet client in the one their `TZ` attribute names (else their account's), and anyone who set none in *&lt;zone&gt;*. *&lt;time&gt;* is Unix seconds, or milliseconds when it has 12 digits or more (as JavaScript and Discord write them), or a date and time such as `2026-12-24 20:00`, read in *&lt;zone&gt;* unless it names an offset. *&lt;zone&gt;* is a zone name (`America/Chicago`), an offset (`+02:00`, `UTC-6`), or anything else [TIMEFMT()](/reference/sharpmush-help/timefmt-function/#timefmt) takes: `local`, hours east of UTC (`5.5`), or an object whose `TZ` attribute names one (`me`, `*Wren`); empty, the game's. One that names none is `#-1 INVALID TIME ZONE`.

Every argument after *&lt;time&gt;* may be left empty for its default:
- *&lt;style&gt;* - `both` (the default), `date`, `time`, `relative` (*in 3 days*) or `countdown` (*in 3 days 1 hour*, ticking in the portal; *started 5 minutes ago* once past). Any other is `#-1 INVALID TIME STYLE`.
- *&lt;format&gt;* - a [TIMEFMT()](/reference/sharpmush-help/timefmt-function/#timefmt) pattern, or `iso`, `rfc`, `short` or `long`, for `date`, `time` and `both`. `$e` is the day without its 0, `$z` the offset as `-0600`, `$N` as `UTC-6`. A comma in a pattern needs a `\`.
- *&lt;ahead&gt;*, *&lt;past&gt;* - what a relative time says instead of *in* and *ago*: `due in`, `overdue by`.

### Examples
```sharp
> think when(1798164000,America/Chicago)
Thu 24 Dec 2026 20:00 UTC-6
> think when(2026-12-24 20:00,America/Chicago,,long)
Thursday 24 December 2026, 20:00 UTC-6
> think when(1798164000000,UTC,time)
02:00 UTC
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [TIMEFMT()](/reference/sharpmush-help/timefmt-function/#timefmt)
- [TIMEZONE()](/reference/sharpmush-help/timezone-function/#timezone)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>

