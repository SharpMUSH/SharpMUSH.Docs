---
title: "json_merge()"
description: "SharpMUSH documentation for json_merge()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "json-merge-function",
  "lookup": "json_merge()",
  "since": "unreleased",
  "aliases": [
    "json_merge"
  ],
  "sections": [
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "json_merge() examples"
    }
  ]
}
-->
## json_merge()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`json_merge(<json>[, <json>, ...])`

Makes one JSON object with the members of every `<json>`. Each `<json>` is an object or an array of objects. An empty `<json>` is skipped, so if() can decide whether to add members.

When two objects have a member of the same name, the later value replaces the earlier one. An object inside an object is replaced whole. To merge the inner objects too, or to remove members, use the `patch` action of [json_mod()](/reference/sharpmush-help/json-mod-function/#json_mod).

If a `<json>` is not an object or an array of objects, json_merge() returns an error starting with #-1.

- [json_merge() examples](/reference/sharpmush-help/json-merge-function/#examples)

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [json()](/reference/sharpmush-help/json-function/#json)
- [json_array()](/reference/sharpmush-help/json-array-function/#json_array)
- [json_mod()](/reference/sharpmush-help/json-mod-function/#json_mod)

</nav>


### Examples

```sharp
> &BASE me={"name":"Rusty key","weight":2}
> think json_merge(v(BASE),json(object,weight,3,found,true))
{"name":"Rusty key","weight":3,"found":true}
```

Member names that come from a list:

```sharp
> think json_merge(json_array(iter(str dex,json(object,%i0,strlen(%i0)),,%r),%r))
{"str":3,"dex":3}
```
