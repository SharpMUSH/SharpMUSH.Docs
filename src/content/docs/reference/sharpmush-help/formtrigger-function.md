---
title: "formtrigger()"
description: "SharpMUSH documentation for formtrigger()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "formtrigger-function",
  "lookup": "formtrigger()",
  "since": "unreleased",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "formtrigger() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "formtrigger() examples"
    }
  ]
}
-->
## formtrigger()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`formtrigger(<options>, <object>/<attribute>, <button>, <field1>[, ... <field10>])`

A form, as [FORM()](/reference/sharpmush-help/form-function/#form) draws it, that runs *&lt;attribute&gt;* on *&lt;object&gt;* when it is sent, as [@TRIGGER](/reference/sharpmush-help/trigger-command/#trigger) does: `%0` to `%9` are the answers in field order, as the player gave them and not evaluated, and `%#` is the player who sent it. The code runs as *&lt;object&gt;*. Its options are form()'s.

You must control *&lt;object&gt;*, and still control it when the form is sent; otherwise the player is told `That form can no longer be sent.` The same happens if the attribute has gone.

- [formtrigger() options](/reference/sharpmush-help/formtrigger-function/#options): card, title, colours, labels, fill command, lock, width and theme
- [formtrigger() examples](/reference/sharpmush-help/formtrigger-function/#examples): a board post

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FORM()](/reference/sharpmush-help/form-function/#form)
- [FIELD()](/reference/sharpmush-help/field-function/#field)
- [@FILL](/reference/sharpmush-help/fill-command/#fill)
- [@TRIGGER](/reference/sharpmush-help/trigger-command/#trigger)
- [LAYOUT FUNCTIONS](/reference/sharpmush-help/layout/#layout-functions)

</nav>


### Options

Options (the first argument, which may be empty). A form sits on a [CARD()](/reference/sharpmush-help/card-function/#card) unless they say otherwise:
- `"card":false` - draw the form on its own, with no card round it.
- `"title":"<text>"` - the card's title.
- `"background":"<tone>"` - tint the card in a [TONE()](/reference/sharpmush-help/tone-function/#tone) colour, as card() does.
- `"button":"<tone>"` - colour the send button in the portal with a [TONE()](/reference/sharpmush-help/tone-function/#tone) colour, such as `error` for a form that deletes something.
- `"labels":"beside"` - put each label to the left of its box in the portal; `"above"`, the default, puts it over the box.
- `"fill":"<command>"` - the command a client without forms is pointed at, with the form's id after it, such as `+join/fill`; [@FILL](/reference/sharpmush-help/fill-command/#fill) by default.
- `"lock":"<key>"` - a lock key, as [@LOCK](/reference/sharpmush-help/locking/#locking) takes, that whoever sends the form must pass, such as `FLAG^WIZARD`. It is read as the form's author reads it, so `me` is the author. Anyone else is told `Permission denied. You may not send this form.`
- `"width":<n>` - the width to draw it at; the reader's by default.
- `"theme":"<theme>"` - colours for the layout; see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes).
- `"class":"<names>"` and `"id":"<name>"` - names the portal's stylesheet can find it by; see [LAYOUT NAMES](/reference/sharpmush-help/layout-names/#layout-names).

### Examples

```sharp
> think [attrib_set(me/POST,lit(@pemit %#=Posted: %0))][formtrigger(,me/POST,Post,field(text,Subject),field(long,Body))]
+============================================================================+
| * Subject                                                                  |
| * Body (several lines)                                                     |
| Type @fill 68a050dc to fill it in.                                         |
+============================================================================+
> think formtrigger(,me/NOTHERE,Post,field(text,Subject))
#-1 NO SUCH ATTRIBUTE
```

Output: what a telnet client without links sees, after [ATTRIB_SET()](/reference/sharpmush-help/attrib_set-function/#attrib_set)'s own `Set.` line. Sending the form with the subject `Lamps` tells the player `Posted: Lamps`.

Errors: those of [FORM()](/reference/sharpmush-help/form-function/#form), `#-1 PERMISSION DENIED` when you do not control the object, and `#-1 NO SUCH ATTRIBUTE`.
