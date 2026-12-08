---
title: "formdecode()"
description: "SharpMUSH documentation for formdecode()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "formdecode-function",
  "lookup": "formdecode()",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {"id": "examples", "heading": "Examples", "lookup": "formdecode() examples"}
  ]
}
-->
## formdecode()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`formdecode(<string>[, <paramname>[, <osep>]])`

formdecode() is intended for use with the HTTP Handler. See [http](/reference/sharpmush-help/http/#http) for more.

formdecode() converts form-encoded data, such as HTTP GET paths (after the ?) or the contents of POST with form-urlencoded data. It searches for the parameter named *&lt;paramname&gt;* and returns with its decoded value.

If *&lt;paramname&gt;* is not given, formdecode() returns a list of parameter names.

If there are multiple values, they will be separated by *&lt;osep&gt;* (default %b).

### Examples

```sharp
> &FORMDATA me=name=Joe&hobby=o%2F%60%20singing%20o%2F%60&like=potato&like=cheese
> say formdecode(v(formdata),name)
You say, "Joe"

> say formdecode(v(formdata),hobby)
You say, "o/` singing o/`"

> say formdecode(v(formdata),like,^)
You say, "potato^cheese"

> say formdecode(v(formdata),,\,)
You say, "name,hobby,like,like"
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FORMQ()](/reference/sharpmush-help/formq-function/#formq)
- [http](/reference/sharpmush-help/http/#http)
- [http examples](/reference/sharpmush-help/http-examples/#http-examples)

</nav>

