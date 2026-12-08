---
title: "render()"
description: "SharpMUSH documentation for render()"
sidebar:
  hidden: true
---

## render()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`render(<string>, <formats>)`

  This function renders the given `<string>` into a given format. Most useful when coding bots, or inserting text into an SQL database to display on a website. `<formats>` is a space-separated list of one or more of the following:

    ansi      --  Convert colors to raw ANSI tags (requires Can_Spoof power)<br>
    html      --  Escape HTML entities (< to &lt;, etc) and convert Pueblo to HTML tags<br>
    markdown  --  Write the string as Markdown, with highlighting as bold and a table as a pipe table<br>
    noaccents --  Downgrade accented characters, as per stripaccents()<br>
    markup    --  Accepted for compatibility; it has no effect

  Examples:
```sharp
say render(<Test 1> & [tagwrap(u,Test 2)], html)
You say, "&lt;Test 1&gt; &amp; <u>Test 2</u>"
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [STRIPACCENTS()](/reference/sharpmush-help/stripaccents-function/#stripaccents)
- [STRIPANSI()](/reference/sharpmush-help/stripansi-function/#stripansi)
- [pueblo](/reference/sharpmush-help/pueblo/#pueblo)
- [@sql](/reference/sharpmush-help/sql-command/#sql)
- [TAGWRAP()](/reference/sharpmush-help/tagwrap-function/#tagwrap)
- [json()](/reference/sharpmush-help/json-function/#json)
- [DECOMPOSEWEB()](/reference/sharpmush-help/decomposeweb-function/#decomposeweb)

</nav>

