---
title: "HTML"
description: "SharpMUSH documentation for HTML"
sidebar:
  hidden: true
---

## HTML

<p class="help-since">Since SharpMUSH 0.9.0</p>


Hyper Text Markup Language (http://www.w3.org)

Three kinds of client receive HTML tags: Pueblo clients (see [pueblo](/reference/sharpmush-help/pueblo/#pueblo)), MXP clients, and the web portal. To utilize HTML, use one of the MUSH HTML Functions (see [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions) for a list).

HTML tags are stripped when sent to any other client.

Pueblo and MXP are different dialects, not one extending the other. Most formatting tags are spelled alike, but a command link is not: Pueblo writes `<a xch_cmd="...">` and MXP writes `<send href="...">`, and each client prints the other's as text. Use [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink) for a command link, and each client gets its own.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [HTML FUNCTIONS](/reference/sharpmush-help/html-functions/#html-functions)
- [pueblo](/reference/sharpmush-help/pueblo/#pueblo)
- [HTML()](/reference/sharpmush-help/html-function/#html)
- [PUEBLO()](/reference/sharpmush-help/pueblo-function/#pueblo)

</nav>

