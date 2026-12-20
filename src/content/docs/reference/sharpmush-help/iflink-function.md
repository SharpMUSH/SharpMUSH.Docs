---
title: "iflink()"
description: "SharpMUSH documentation for iflink()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "iflink-function",
  "lookup": "iflink()",
  "since": "unreleased",
  "aliases": [],
  "sections": [
    {
      "id": "who-sees",
      "heading": "Who sees it",
      "lookup": "iflink() who sees it"
    },
    {
      "id": "example",
      "heading": "Example",
      "lookup": "iflink() example"
    }
  ]
}
-->
## iflink()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`iflink(<content>[, <otherwise>])`

Shows *&lt;content&gt;* only to a reader whose client follows command links. Everyone else sees *&lt;otherwise&gt;*, or nothing. Use it for a line made only of [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)s, which a client without links shows as words that do nothing.

- [iflink() who sees it](/reference/sharpmush-help/iflink-function/#who-sees-it): which clients get the content
- [iflink() example](/reference/sharpmush-help/iflink-function/#example): a line of actions under a message

On a line of its own in a [BOX()](/reference/sharpmush-help/box-function/#box) body, iflink() is a section of the box, as [IFPICTURE()](/reference/sharpmush-help/ifpicture-function/#ifpicture) is: a [RULE()](/reference/sharpmush-help/rule-function/#rule) at its start divides the box, and a reader who does not see it gets the box without it. On its own line with nothing for the reader, iflink() leaves no empty line.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [CMDLINK()](/reference/sharpmush-help/cmdlink-function/#cmdlink)
- [IFPICTURE()](/reference/sharpmush-help/ifpicture-function/#ifpicture)
- [BOX()](/reference/sharpmush-help/box-function/#box)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Who sees it

Each reader's client is checked when the text is sent to them:

- The web portal and a Pueblo client see *&lt;content&gt;*.
- An MXP client sees *&lt;content&gt;* once it has said it supports `SEND`. Until it answers, it sees *&lt;otherwise&gt;*.
- A plain telnet client sees *&lt;otherwise&gt;*.

A screen reader is treated like its client: in the portal it hears *&lt;content&gt;*.

### Example

```sharp
> think box(Count me in.%r[iflink([rule()]%r[cmdlink(Reply,@mail/reply 1=)] - [cmdlink(Clear,@mail/clear 1)])],,20,{{"border":"ascii"}})
+------------------+
| Count me in.     |
+------------------+
```

Output: what a plain telnet client sees. The portal, Pueblo, and MXP clients that support `SEND` show a divider and the two links under the message.
