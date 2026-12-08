---
title: "JSON Paths"
description: "SharpMUSH documentation for JSON Paths"
sidebar:
  hidden: true
---

## JSON Paths

  json_mod() and the extract argument for json_query() take a path string that describes what part of a JSON object or array to act on. All paths start with a $ to indicate the base JSON value, and 0 or more specifiers in the following formats:

  .FIELD - the name of a field in a JSON object.<br>
  `[N]`    - the Nth element of a JSON array. Note that the brackets need to be escaped.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [json_mod()](/reference/sharpmush-help/json-mod-function/#json_mod)
- [json_query()](/reference/sharpmush-help/json-query-function/#json_query)
- [JSON FUNCTIONS](/reference/sharpmush-help/json-functions/#json-functions)

</nav>

