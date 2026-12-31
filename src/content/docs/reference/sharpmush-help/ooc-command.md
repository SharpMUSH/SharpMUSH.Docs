---
title: "ooc"
description: "SharpMUSH documentation for ooc"
---

<!-- help-article
{
  "corpus": "help",
  "id": "ooc-command",
  "lookup": "ooc",
  "since": "0.9.0",
  "aliases": ["ooc/noeval"],
  "listedIn": ["Commands"],
  "sections": []
}
-->
## ooc

<p class="help-since">Since SharpMUSH 0.9.0</p>


`ooc[/noeval] <message>`<br>
`ooc[/noeval] :<action>`<br>
`ooc[/noeval] ;<action>`

Speaks out of character to the room you are in. The room hears `<OOC> Name: message`. A message that starts with `:` poses instead (`<OOC> Name waves`), and one that starts with `;` semiposes, with no space after the name. The `/noeval` switch stops the message from being evaluated.

It is spoken the way [say](/reference/sharpmush-help/quote/) and [pose](/reference/sharpmush-help/pose/) are: the room's Speech lock applies, your [@speechmod](/reference/sharpmush-help/speechmod-command/#speechmod) changes the words once (with `"`, `:` or `;` as `%1`), the name is the one you speak under, and a gagged player cannot use it.

When you are focused on the active scene of the room you are standing in, the line is also written into that scene as a pose of type `ooc`, and live scene views show it. The room then hears the scene's number in the marker: `<OOC` followed by a middle dot and the number, then `>`. The pose is the line the room heard without the `<OOC>` marker, under your own name rather than your scene persona. You must also hold the `scene.pose` permission when you speak; the scene package's ``FUN`MAY`` decides. Anywhere else nothing is written into a scene.

Staff can change how the line looks. `+config scene/ooc-mark` sets the marker outside a scene, `+config scene/ooc-scene-mark` the one in a scene, with `\%0` where the scene's number goes, and `+config scene/ooc-says=yes` writes `Name says, "message"` instead of `Name: message`.

```sharp
> ooc :has to leave in five minutes.
```

Output: the room sees `<OOC> Alice has to leave in five minutes.`

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene system](/reference/sharpmush-help/scene-system/#scene-system)
- [say](/reference/sharpmush-help/quote/)
- [pose](/reference/sharpmush-help/pose/)

</nav>

