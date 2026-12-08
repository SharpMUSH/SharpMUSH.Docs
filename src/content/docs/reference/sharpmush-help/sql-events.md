---
title: "SQL Events"
description: "SharpMUSH documentation for SQL Events"
sidebar:
  hidden: true
---

## SQL Events
SharpMUSH opens a connection for each sql() query, so these report a change: whether the latest attempt to reach the SQL server worked, against the one before it.

- **sql\`connect** (*platform*)
- Triggered on successful connect to the SQL database, the first time and after a failure. *&lt;platform&gt;* is 'mysql', 'postgresql' or 'sqlite3'.

- **sql\`connectfail** (*platform*, *error*)
- Triggered on unsuccessful connect to the SQL database, when the attempt before it failed too or there was none. *&lt;error&gt;* is the database driver's message.

- **sql\`disconnect** (*platform*, *error*)
- Triggered when the SQL database cannot be reached after it could be. sql() tries again on its next query.

%# is whoever ran the query.
