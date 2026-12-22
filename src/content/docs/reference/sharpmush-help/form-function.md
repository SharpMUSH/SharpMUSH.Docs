---
title: "form()"
description: "SharpMUSH documentation for form()"
---

<!-- help-article
{
  "corpus": "help",
  "id": "form-function",
  "lookup": "form()",
  "since": "unreleased",
  "aliases": [],
  "sections": [
    {
      "id": "options",
      "heading": "Options",
      "lookup": "form() options"
    },
    {
      "id": "examples",
      "heading": "Examples",
      "lookup": "form() examples"
    },
    {
      "id": "edit-forms",
      "heading": "Edit forms",
      "lookup": "form() edit forms"
    }
  ]
}
-->
## form()

<p class="help-since">Unreleased: in the next SharpMUSH release</p>


`form(<options>, <command>, <button>, <field1>[, ... <field10>])`

A form a player fills in and sends: an application, a board post, a shop order. Sending it runs *&lt;command&gt;* as if the player typed it, with `%0` to `%9` replaced by their answers in field order. Each field comes from [FIELD()](/reference/sharpmush-help/field-function/#field); a form takes 1 to 10.

*&lt;command&gt;* is kept as written, not evaluated; braces round the whole of it are removed. It runs with the player's own permissions, so a form needs none of its own. Use [FORMTRIGGER()](/reference/sharpmush-help/formtrigger-function/#formtrigger) to run code of yours instead.

- The web portal draws the form, with a box for each field and a button labelled *&lt;button&gt;*.
- Every other client, Pueblo included, and a screen reader, gets each field in words and a link to [@FILL](/reference/sharpmush-help/fill-command/#fill) and the form's id, or is told to type them. @fill asks for each answer in turn; name your own command with the `"fill"` option to take over.

The game checks every answer when the form comes back, whatever the client checked: a required field left empty, a number out of range or a choice the form did not offer is refused with a message saying which field, and nothing runs.

A form is kept in the world under an id made from what it holds, so the same form() gives the same id.

- [form() options](/reference/sharpmush-help/form-function/#options): card, title, colours, labels, fill command, lock, width and theme
- [form() examples](/reference/sharpmush-help/form-function/#examples): an application form, a form without a card
- [form() edit forms](/reference/sharpmush-help/form-function/#edit-forms): start with what is stored and save it back

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [FIELD()](/reference/sharpmush-help/field-function/#field)
- [FORMTRIGGER()](/reference/sharpmush-help/formtrigger-function/#formtrigger)
- [@FILL](/reference/sharpmush-help/fill-command/#fill)
- [CARD()](/reference/sharpmush-help/card-function/#card)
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
> think form({{"title":"Apply"}},+apply %0=%1,Apply,field(text,Character name,{{"required":true}}),field(choice,Faction,Crown|Guild|Free))
+==================================< Apply >=================================+
| * Character name (required)                                                |
| * Faction: Crown, Guild or Free                                            |
| Type @fill e13fff11 to fill it in.                                         |
+============================================================================+
> think form({{"card":false,"fill":"+apply/fill"}},+apply %0,Apply,field(text,Character name))
* Character name
Type +apply/fill 2f960558 to fill it in.
> think form(,+apply %0,Apply,Just words)
#-1 FORM FIELDS COME FROM FIELD()
```

Output: what a telnet client without links sees. Sent from the portal with `Wren` and `Guild`, the first form runs `+apply Wren=Guild` as the player.

Errors: `#-1 A FORM NEEDS A COMMAND`, `#-1 A FORM NEEDS A BUTTON`, `#-1 A FORM TAKES 1 TO 10 FIELDS`, `#-1 FORM FIELDS COME FROM FIELD()`, `#-1 INVALID FILL COMMAND`, `#-1 INVALID LOCK`.

### Edit forms

A field's `value` is evaluated, so a form can start with what is stored and save the answer back. Build the field's options with [JSON()](/reference/sharpmush-help/json-function/#json), so quotes in the stored text do not break them:

```sharp
> think [attrib_set(me/SHORT-DESC,A tall figure in a grey coat.)][form({{"title":"Your short description"}},&SHORT-DESC me=%0,Save,field(text,Short description,json(object,value,json(string,get(me/SHORT-DESC)))))]
+=========================< Your short description >=========================+
| * Short description                                                        |
| Type @fill 99412744 to fill it in.                                         |
+============================================================================+
```

Output: what a telnet client without links sees, after attrib_set()'s own `Set.` line. The portal shows the box holding `A tall figure in a grey coat.`, and sending it runs `&SHORT-DESC me=<the new text>` as the player. An object that builds the form for other players, in a `$`-command, can only start the box with what it may read: give the attribute the `visual` flag, or read it with an object that may. To save somewhere the player cannot set, use [FORMTRIGGER()](/reference/sharpmush-help/formtrigger-function/#formtrigger) on an object of yours that checks `%#` and sets it.
