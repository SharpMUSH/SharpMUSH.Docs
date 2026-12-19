---
title: "\""
description: "SharpMUSH documentation for \""
sidebar:
  hidden: true
---

## "

<p class="help-since">Since SharpMUSH 0.9.0</p>

`say[/noeval] <message>`<br>
`"<message>`

Says `<message>` out loud. The message will be enclosed in double-quotes. A single double-quote is the abbreviation for this common command. If the `/noeval` switch is given, `<message>` will not be evaluated.

If you have a SPEECHMOD attribute set, it will be evaluated with `<message>` passed as %0 or `%<message>` and " (a double-quote) passed as %1 or `%<type>`. The result is shown instead of `<message>`, as long as it evaluates to a non-empty string.

If `<message>` begins with a double-quote and the chat_strip_quote @config option is on, the leading " will be stripped.

Phone keyboards often turn " into a curly double quote. While the smart_quote_say @config option is on (the default), a line that starts with either curly double quote (the opening or the closing one) says the rest too.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [:](/reference/sharpmush-help/pose/)
- [whisper](/reference/sharpmush-help/whisper/#whisper)
- [@SPEECHMOD](/reference/sharpmush-help/speechmod-command/#speechmod)
- [@emit](/reference/sharpmush-help/emit-command/#emit)
- [page](/reference/sharpmush-help/page/#page)
- [gs talking](/reference/sharpmush-help/gs-talking/#getting-started-talking)
- [POSE()](/reference/sharpmush-help/pose-function/#pose)

</nav>

