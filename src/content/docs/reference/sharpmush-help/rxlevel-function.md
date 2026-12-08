---
title: "rxlevel()"
description: "SharpMUSH documentation for rxlevel()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "rxlevel-function",
  "lookup": "rxlevel()",
  "since": "0.9.0",
  "aliases": [
    "rxlevel",
    "txlevel()",
    "txlevel",
    "hasrxlevel()",
    "hasrxlevel",
    "hastxlevel()",
    "hastxlevel",
    "listrlevels()",
    "listrlevels"
  ],
  "sections": [
    {
      "id": "rxlevel-examples",
      "heading": "Examples",
      "lookup": "rxlevel examples"
    }
  ]
}
-->
## rxlevel()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`rxlevel(<object>[, <levels>])`<br>
`txlevel(<object>[, <levels>])`<br>
`hasrxlevel(<object>, <level>)`<br>
`hastxlevel(<object>, <level>)`<br>
`listrlevels()`

RhostMUSH's and TinyMUX's reality-level functions, over [@reality](/reference/sharpmush-help/reality/#reality) layers. A level is a layer, named itself or by one of its aliases; case does not matter.

- `rxlevel()` and `txlevel()` return the layers `<object>` receives or transmits. Given `<levels>`, they change them as [@rxlevel](/reference/sharpmush-help/rxlevel-command/#rxlevel) does and return nothing.
- `hasrxlevel()` and `hastxlevel()` return 1 when `<object>` receives or transmits `<level>`, else 0. A name that is not a layer or alias returns `#-1 NO SUCH LEVEL`.
- `listrlevels()` returns every configured layer.

You must control `<object>`. A dbref is taken as it stands, so you can read an object you cannot perceive. Changing levels needs the `reality.admin` permission, as `@reality` does.

See [rxlevel examples](/reference/sharpmush-help/rxlevel-function/#examples).

### Examples

A world with the layers `normal` and `ghost`, and `spirit` an alias of `ghost`:

```sharp
> think listrlevels()
normal ghost
> think rxlevel(#10,spirit)[rxlevel(#10)]
normal ghost
> think hasrxlevel(#10,Spirit) hastxlevel(#10,ghost)
1 0
```

Output: `#10` receives both layers, and transmits only `normal`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@reality](/reference/sharpmush-help/reality/#reality)
- [@rxlevel](/reference/sharpmush-help/rxlevel-command/#rxlevel)
- [cansee()](/reference/sharpmush-help/cansee-function/#cansee)
- [RXDESC()](/reference/sharpmush-help/rxdesc-function/#rxdesc)

</nav>

