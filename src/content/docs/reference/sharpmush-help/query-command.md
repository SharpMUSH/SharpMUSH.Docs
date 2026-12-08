---
title: "@query"
description: "SharpMUSH documentation for @query"
---

<!-- help-article
{
  "corpus": "help",
  "id": "query-command",
  "lookup": "@query",
  "since": "1.0.0",
  "aliases": [
    "@dialect_query"
  ],
  "sections": []
}
-->
## @query

<p class="help-since">Since SharpMUSH 1.0.0</p>


`@query/sql <object>/<attribute>=<database>/<query>`

@query runs an SQL query and triggers the attribute once for each row, exactly as [@mapsql](/reference/sharpmush-help/mapsql-command/#mapsql) does: the row number is in `%0` and the columns in `%1` onward. SharpMUSH has one SQL connection, so the database name before the slash is not used. The query is evaluated before it runs, and @query needs the same permission as @mapsql.

@query is TinyMUX's command, reached under the `mux` dialect (see [compatibility config](/reference/sharpmush-help/compatibility-config/#compatibility-config)); its own name everywhere is @dialect_query.

```sharp
> &ROW Logger=@pemit %#=Row %0: %1
> @query/sql Logger/ROW=game/SELECT name FROM scores
Row 1: Alice
Row 2: Bob
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@mapsql](/reference/sharpmush-help/mapsql-command/#mapsql)
- [@sql](/reference/sharpmush-help/sql-command/#sql)

</nav>

