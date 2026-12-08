---
title: "time()"
description: "SharpMUSH documentation for time()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "time-function",
  "lookup": "time()",
  "since": "0.9.0",
  "aliases": [
    "UTCTIME()",
    "time"
  ],
  "sections": [
    {
      "id": "timezone-examples",
      "heading": "Timezone examples",
      "lookup": "time timezone examples"
    }
  ],
  "redirects": {
    "TIME2": "time timezone examples"
  }
}
-->
## time()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`time()`<br>
`time(<timezone>)`<br>
`time(<dbref>)`<br>
`time(<timezone>, <places>)`

time() gives you the current time on the MUSH. By default this is the time on the server the MUSH is running on, and not the time of the caller.

With an argument, time() returns the time in the specified timezone, or in the timezone set in the specified object's TZ attribute, or for a player without one, its account's; for more information, see [timezones](/reference/sharpmush-help/timezones/#timezones).

utctime() is an alias for time(utc).

A second argument, as TinyMUX takes it, gives the seconds up to `<places>` decimal places, at most 7; trailing zeros are dropped. A `<timezone>` of `local` is the server's time.

### Timezone examples

Examples (Assuming the server is the USA's Pacific timezone):

```sharp
> think utctime()
Fri Mar 02 03:19:54 2012
> think time(utc)
Fri Mar 02 03:19:54 2012
> think time()
Thu Mar 01 19:19:54 2012
> think time(-8)
Thu Mar 01 19:20:25 2012
> think time(US/Pacific)
Thu Mar 01 19:20:25 2012
> think time(utc,3)
Fri Mar 02 03:19:54.125 2012
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [timefmt()](/reference/sharpmush-help/timefmt-function/#timefmt)
- [TIMESTRING()](/reference/sharpmush-help/timestring-function/#timestring)
- [CONVSECS()](/reference/sharpmush-help/convsecs-function/#convsecs)
- [CONVTIME()](/reference/sharpmush-help/convtime-function/#convtime)
- [timezone()](/reference/sharpmush-help/timezone-function/#timezone)
- [timezones](/reference/sharpmush-help/timezones/#timezones)
- [UPTIME()](/reference/sharpmush-help/uptime-function/#uptime)

</nav>

