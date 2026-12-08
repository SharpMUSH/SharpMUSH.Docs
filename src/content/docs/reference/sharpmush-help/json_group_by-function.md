---
title: "json_group_by()"
description: "SharpMUSH documentation for json_group_by()"
sidebar:
  hidden: true
---

## json_group_by()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`json_group_by([<object>/]<attribute>, <list>[, <delimiter>])`

  json_group_by() buckets the elements of `<list>` by a computed key: `<attribute>` (or a #lambda) is evaluated once per element (the element passed as %0, as in filter() and map()), and its result becomes that element's group key. The result is a JSON object mapping each key, in first-seen order, to a JSON array of the elements that produced it.

  Because the key is computed by an attribute, it can be anything derived from the element: an attribute fetched off a dbref, a substring, a classification. An empty list yields {}. Use json_query() to take the result apart.

  Example: group the contents of a room by faction:
```sharp
> &FACTIONOF me=get(%0/FACTION)
> think json_group_by(FACTIONOF, lcon(here))
{"Rebels":["#12","#40"],"Empire":["#7"]}
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [json()](/reference/sharpmush-help/json-function/#json)
- [json_array()](/reference/sharpmush-help/json-array-function/#json_array)
- [json_query()](/reference/sharpmush-help/json-query-function/#json_query)
- [FILTER()](/reference/sharpmush-help/filter-function/#filter)
- [MAP()](/reference/sharpmush-help/map-function/#map)
- [CHAIN()](/reference/sharpmush-help/chain-function/#chain)

</nav>

