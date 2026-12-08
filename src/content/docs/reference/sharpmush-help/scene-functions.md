---
title: "Scene Functions"
description: "SharpMUSH documentation for Scene Functions"
---

<!-- help-article
{
  "corpus": "help",
  "id": "scene-functions",
  "lookup": "scene functions",
  "aliases": [],
  "listedIn": ["function list objects"],
  "sections": [
    {"id": "scene", "heading": "scene()", "lookup": "scene()", "aliases": []},
    {"id": "scenelist", "heading": "scenelist()", "lookup": "scenelist()", "aliases": []},
    {"id": "scenelist-members", "heading": "Scenes by Member", "lookup": "scenelist members", "aliases": ["scenelist mine", "scenelist shared"]},
    {"id": "scenewhere", "heading": "scenewhere()", "lookup": "scenewhere()", "aliases": []},
    {"id": "sceneposes", "heading": "sceneposes()", "lookup": "sceneposes()", "aliases": []},
    {"id": "scenepose", "heading": "scenepose()", "lookup": "scenepose()", "aliases": []},
    {"id": "scenemembers", "heading": "scenemembers()", "lookup": "scenemembers()", "aliases": []},
    {"id": "scenemember", "heading": "scenemember()", "lookup": "scenemember()", "aliases": []},
    {"id": "scenefocus", "heading": "scenefocus()", "lookup": "scenefocus()", "aliases": []}
  ]
}
-->
## Scene Functions

These functions read the Scene System's records and change nothing. A scene can be read by anyone holding the `scene.view` permission, which the scene package gives to everyone, unless it is hidden: private and invite-only, or private and finished or cancelled. Every scene can be read by its owner, members, invited players and wizards; for anyone else a function about it returns `#-1 PERMISSION`. The reader is the enactor (`%#`), not the object running the code, so a scene package command shows each player what they may see. A missing scene, pose or member is `#-1 NOT FOUND`.

- [scene()](/reference/sharpmush-help/scene-function/#scene): one field of a scene
- [scenelist()](/reference/sharpmush-help/scenelist-function/#scenelist): scene ids by status, schedule or member
- [scenewhere()](/reference/sharpmush-help/scenewhere-function/#scenewhere): the active scene in a room
- [sceneposes()](/reference/sharpmush-help/sceneposes-function/#sceneposes): a scene's pose ids
- [scenepose()](/reference/sharpmush-help/scenepose-function/#scenepose): one field of a pose
- [scenemembers()](/reference/sharpmush-help/scenemembers-function/#scenemembers): a scene's members
- [scenemember()](/reference/sharpmush-help/scenemember-function/#scenemember): one field of a member
- [scenefocus()](/reference/sharpmush-help/scenefocus-function/#scenefocus): a player's current scene

The [scene type functions](/reference/sharpmush-help/scene-type-functions/#scene-type-and-detail-functions) read the pose types and scene details. The [scene write functions](/reference/sharpmush-help/scene-write-functions/#scene-write-functions) change scenes.

### Scenes by Member

`scenelist(mine[, <player>])`
`scenelist(shared, <player>[, <player>])`

- `mine`: the scenes you are a member of, cancelled ones left out; with `<player>`, every scene of that player's instead
- `shared`: the scenes two players are both members of, latest activity first, found among the first player's latest 200; with one name, you and that player

A player that is not found is `#-1 NO SUCH PLAYER`.

```sharp
> think scenelist(shared, Bob)
```

Output: 40 31 12

<div hidden>
<a class="help-topic-moved" id="scene" href="/reference/sharpmush-help/scene-function/" tabindex="-1">scene()</a>
<a class="help-topic-moved" id="scenelist" href="/reference/sharpmush-help/scenelist-function/" tabindex="-1">scenelist()</a>
<a class="help-topic-moved" id="scenewhere" href="/reference/sharpmush-help/scenewhere-function/" tabindex="-1">scenewhere()</a>
<a class="help-topic-moved" id="sceneposes" href="/reference/sharpmush-help/sceneposes-function/" tabindex="-1">sceneposes()</a>
<a class="help-topic-moved" id="scenepose" href="/reference/sharpmush-help/scenepose-function/" tabindex="-1">scenepose()</a>
<a class="help-topic-moved" id="scenemembers" href="/reference/sharpmush-help/scenemembers-function/" tabindex="-1">scenemembers()</a>
<a class="help-topic-moved" id="scenemember" href="/reference/sharpmush-help/scenemember-function/" tabindex="-1">scenemember()</a>
<a class="help-topic-moved" id="scenefocus" href="/reference/sharpmush-help/scenefocus-function/" tabindex="-1">scenefocus()</a>
</div>
