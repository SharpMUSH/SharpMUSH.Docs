---
title: "json_fill()"
description: "SharpMUSH documentation for json_fill()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "json-fill-function",
  "lookup": "json_fill()",
  "since": "0.9.0",
  "aliases": [
    "json_fill"
  ],
  "sections": [
    {
      "id": "fill-examples",
      "heading": "Fill examples",
      "lookup": "json_fill fill examples"
    },
    {
      "id": "optional-members",
      "heading": "Optional members",
      "lookup": "json_fill optional members"
    }
  ]
}
-->
## json_fill()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`json_fill(<json>, <pointer>, <value>[, <pointer>, <value>, ...])`

Returns `<json>` with the value at each `<pointer>` replaced by its `<value>`. `<json>` is a template: usually JSON stored in an attribute and read with v() or get(), so a large structure such as a portal form is written once instead of being rebuilt from many json() calls every time it is used.

A `<pointer>` is a JSON Pointer: each step starts with `/`, an object member by its name and an array element by its number counted from 0. `/pages/0/title` is the `title` of the first element of `pages`. A `/` inside a member name is written `~1`, and a `~` is written `~0`. An empty pointer names the whole template. The pointer must name a value the template already has; json_fill() cannot add a member.

A `?` after the pointer, as in `/hint?`, leaves the member out of the result when `<value>` is empty. See [json_fill optional members](/reference/sharpmush-help/json-fill-function/#optional-members).

What the template holds at a pointer decides how `<value>` is read:

string            any text, written as a JSON string with quotes and escapes added<br>
number            a number<br>
true or false     "true", "1", "false" or "0"<br>
object, array or null    valid JSON, for instance from json() or json_array()

Values are plain text: colour and markup are removed. If the template is not valid JSON, or a pointer or value is wrong, json_fill() returns an error starting with #-1 that names the pointer.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [json()](/reference/sharpmush-help/json-function/#json)
- [json_get()](/reference/sharpmush-help/json-get-function/#json_get)
- [json_merge()](/reference/sharpmush-help/json-merge-function/#json_merge)
- [json_mod()](/reference/sharpmush-help/json-mod-function/#json_mod)
- [json_query()](/reference/sharpmush-help/json-query-function/#json_query)

</nav>


### Fill examples

```sharp
> &schema me={"title":"","pages":[{"title":"","order":0}],"open":false}
> think json_fill(v(schema),/title,Hello %n,/pages/0/title,First,/pages/0/order,1,/open,1)
{"title":"Hello Bob","pages":[{"title":"First","order":1}],"open":true}
```

```sharp
> think json_fill(v(schema),/pages/0/order,soon)
#-1 VALUE FOR /pages/0/order MUST BE A NUMBER
```

### Optional members

`json_fill(<json>, <pointer>?, <value>)`

With a `?` after its pointer, a member is removed when `<value>` is empty. When `<value>` is not empty, the member is filled as usual. Without the `?`, an empty value for a string is written as `""`.

```sharp
> &BUTTON me={"label":"","hint":"","order":0}
> think json_fill(v(BUTTON),/label,Save,/hint?,,/order?,)
{"label":"Save"}
> think json_fill(v(BUTTON),/label,Save,/hint?,Saves the page,/order?,2)
{"label":"Save","hint":"Saves the page","order":2}
```

An array element can be removed the same way. Every pointer still counts from the array in the template, even when an earlier pointer removes an element:

```sharp
> &LIST me=["","",""]
> think json_fill(v(LIST),/0?,,/1,second,/2,third)
["second","third"]
```

If the template has a member whose own name ends in `?`, a pointer to that name always fills it. Add a second `?` to remove it when `<value>` is empty.
