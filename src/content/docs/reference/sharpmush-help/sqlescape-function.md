---
title: "sqlescape()"
description: "SharpMUSH documentation for sqlescape()"
sidebar:
  hidden: true
---

## sqlescape()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`sqlescape(<string>)`

  This function performs SQL-server-implemented escaping of `<string>`. It's important to escape arbitrary data before passing it to the sql() and mapsql() functions, or @sql command, to prevent SQL injection attacks. Like sql(), it needs the SQL_OK power.

  Example:
```sharp
think sqlescape(You don't say)
You don\'t say
```

    OR

    You don''t say


  When used in an SQL query, the results of an sqlescape() function should be enclosed in single quotes.

  Anyone may use this function. If SQL is not enabled, it returns #-1 SQL IS NOT ENABLED.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [SQL()](/reference/sharpmush-help/sql-function/#sql)
- [MAPSQL()](/reference/sharpmush-help/mapsql-function/#mapsql)
- [@sql](/reference/sharpmush-help/sql-command/#sql)
- [@mapsql](/reference/sharpmush-help/mapsql-command/#mapsql)

</nav>

