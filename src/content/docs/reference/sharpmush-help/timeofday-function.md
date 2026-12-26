---
title: "timeofday()"
description: "SharpMUSH documentation for timeofday()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "timeofday-function",
  "lookup": "timeofday()",
  "since": "unreleased",
  "aliases": [
    "timeofday",
    "ICTIME"
  ],
  "sections": []
}
-->
## timeofday()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`timeofday()`<br>
`timeofday(<room>)`<br>
`timeofday(<room>, <seconds>)`

Returns the time of day in `<room>`, from `00:00` to `23:59`. Without `<room>` it is the room that the object running the code is in. For the room of a player who runs it, use `timeofday(room(%#))`.

The time is the first of these that there is:

- `ICTIME` on the room or its parent, a time such as `22:30`. It stays the same until someone changes it. A value that is not a time is ignored.
- the time a package gives the game, such as the `time` package's IC time.
- the real time, in the server's time zone.

With `<seconds>`, a moment as secs() returns it, the last two are the time of day at that moment.

```sharp
> think timeofday(here)
15:42
> &ICTIME here=22:30
The Docks/ICTIME - Set.
> think timeofday(here)
22:30
```

`ICTIME` is watched: `` WATCH`ICTIME`<name> `` on the event handler runs when one changes.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [time()](/reference/sharpmush-help/time-function/#time)
- [secs()](/reference/sharpmush-help/secs-function/#secs)
- [@attribute](/reference/sharpmush-help/attribute-command/#attribute)

</nav>

