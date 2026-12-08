---
title: "scenedetail()"
description: "SharpMUSH documentation for scenedetail()"
sidebar:
  hidden: true
---

## scenedetail()

`scenedetail([<key>[, <field>]])`

With no key, the keys of the scene details, separated by spaces, lowest `order` first.

With a key, one field of that scene detail; `label` when no field is given. The others are:

- `hint`: one line saying what goes in it
- `choices`: the values it allows, separated by `|`, or empty when any text will do
- `many`: 1 when a scene may give it several values, kept separated by `|`
- `listed`: 1 when it is shown beside the title in scene lists
- `tone`: the tone its values are shown in, or empty
- `order`: its place in lists, lowest first
- `hidden`: 1 when it is kept for code only and never shown
- `sort`: the key of the detail whose number puts scenes in this one's order, or empty

A key the game does not define is `#-1 NO SUCH SCENE DETAIL`, and any other field is `#-1 UNKNOWN DETAIL FIELD`. The fields `check` and `value` take a third argument; see [scenedetail check](/reference/sharpmush-help/scene-type-functions/#scenedetail-check) and [scenedetail value](/reference/sharpmush-help/scene-type-functions/#scenedetail-value).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene type functions](/reference/sharpmush-help/scene-type-functions/#scene-type-and-detail-functions)

</nav>

