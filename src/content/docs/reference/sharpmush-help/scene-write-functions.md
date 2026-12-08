---
title: "Scene Write Functions"
description: "SharpMUSH documentation for Scene Write Functions"
---

<!-- help-article
{
  "corpus": "help",
  "id": "scene-write-functions",
  "lookup": "scene write functions",
  "aliases": [],
  "listedIn": ["function list objects"],
  "sections": [
    {"id": "scenecreate", "heading": "scenecreate()", "lookup": "scenecreate()", "since": "0.9.0", "aliases": []},
    {"id": "sceneinvite", "heading": "sceneinvite()", "lookup": "sceneinvite()", "since": "0.9.0", "aliases": []},
    {"id": "sceneuninvite", "heading": "sceneuninvite()", "lookup": "sceneuninvite()", "since": "1.1.2", "aliases": []},
    {"id": "scenejoin", "heading": "scenejoin()", "lookup": "scenejoin()", "since": "0.9.0", "aliases": []},
    {"id": "sceneset", "heading": "sceneset()", "lookup": "sceneset()", "since": "0.9.0", "aliases": []},
    {"id": "sceneaddpose", "heading": "sceneaddpose()", "lookup": "sceneaddpose()", "since": "0.9.0", "aliases": []},
    {"id": "scenesetpose", "heading": "scenesetpose()", "lookup": "scenesetpose()", "since": "0.9.0", "aliases": []},
    {"id": "sceneeditpose", "heading": "sceneeditpose()", "lookup": "sceneeditpose()", "since": "0.9.0", "aliases": []},
    {"id": "sceneundo", "heading": "sceneundo()", "lookup": "sceneundo()", "since": "0.9.0", "aliases": ["sceneredo()"]},
    {"id": "scenemovepose", "heading": "scenemovepose()", "lookup": "scenemovepose()", "since": "0.9.0", "aliases": []},
    {"id": "scenedelpose", "heading": "scenedelpose()", "lookup": "scenedelpose()", "since": "0.9.0", "aliases": []},
    {"id": "sceneaddmember", "heading": "sceneaddmember()", "lookup": "sceneaddmember()", "since": "0.9.0", "aliases": []},
    {"id": "sceneunmember", "heading": "sceneunmember()", "lookup": "sceneunmember()", "since": "0.9.0", "aliases": []},
    {"id": "scenesetfocus", "heading": "scenesetfocus()", "lookup": "scenesetfocus()", "since": "0.9.0", "aliases": []},
    {"id": "sceneshowas", "heading": "sceneshowas()", "lookup": "sceneshowas()", "since": "0.9.0", "aliases": []},
    {"id": "sceneplot", "heading": "sceneplot()", "lookup": "sceneplot()", "since": "0.9.0", "aliases": []}
  ]
}
-->
## Scene Write Functions

These functions change the Scene System's records, as [@scene](/reference/sharpmush-help/scene-command/#scene) does. Only wizards may use them, and they return `#-1 SIDE EFFECTS DISABLED FOR THIS FUNCTION` while the game turns side-effect functions off (see [@config](/reference/sharpmush-help/config-command/#config)). They check nothing else: the scene package's commands decide who may do what. A player or a room may be named by name, `me`, `here` or dbref. A missing scene or pose is `#-1 NOT FOUND`.

- [scenecreate()](/reference/sharpmush-help/scene-write-functions/#scenecreate): make a scene
- [sceneinvite()](/reference/sharpmush-help/scene-write-functions/#sceneinvite): invite a player to a scene
- [sceneuninvite()](/reference/sharpmush-help/scene-write-functions/#sceneuninvite): withdraw a player's invitation
- [scenejoin()](/reference/sharpmush-help/scene-write-functions/#scenejoin): let a player join a scene
- [sceneset()](/reference/sharpmush-help/scene-write-functions/#sceneset): set one key of a scene
- [sceneaddpose()](/reference/sharpmush-help/scene-write-functions/#sceneaddpose): add a pose
- [scenesetpose()](/reference/sharpmush-help/scene-write-functions/#scenesetpose): set one key of a pose
- [sceneeditpose()](/reference/sharpmush-help/scene-write-functions/#sceneeditpose): edit a pose's content
- [sceneundo()](/reference/sharpmush-help/scene-write-functions/#sceneundo): step a pose back or forward through its versions
- [scenemovepose()](/reference/sharpmush-help/scene-write-functions/#scenemovepose): move a pose
- [scenedelpose()](/reference/sharpmush-help/scene-write-functions/#scenedelpose): delete a pose
- [sceneaddmember()](/reference/sharpmush-help/scene-write-functions/#sceneaddmember): add a member or change their role
- [sceneunmember()](/reference/sharpmush-help/scene-write-functions/#sceneunmember): remove a member
- [scenesetfocus()](/reference/sharpmush-help/scene-write-functions/#scenesetfocus): set or clear a player's current scene
- [sceneshowas()](/reference/sharpmush-help/scene-write-functions/#sceneshowas): set a member's name in a scene
- [sceneplot()](/reference/sharpmush-help/scene-write-functions/#sceneplot): make, change, link and unlink plots

### scenecreate()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`scenecreate(<room>, <owner>[, <title>[, <pitch>[, <scheduledfor>[, <public>[, <joinpolicy>]]]]])`

Makes a scene owned by `<owner>` in `<room>` and returns its id. It is public unless `<public>` is 0, and its join policy is `open` unless `<joinpolicy>` is `invite-only`; both are stored with the scene, so a hidden scene is never shown. Another policy is `#-1 A new scene's join policy is open or invite-only.` An empty room makes a scene with no room yet. The scene's status is `new`, or `scheduled` when `<scheduledfor>` gives it a time in UTC milliseconds. A scheduled scene needs a title, a pitch and a time still to come, or the result is `#-1 A scheduled scene needs a title, pitch and future UTC millisecond time.` Making a scene raises the ``scene`status`` event (see [scene events](/reference/sharpmush-help/scene-events/#scene-events)).

```sharp
> think scenecreate(here, me, Harbour Night)
```

Output: 12, the new scene's id.

### sceneinvite()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneinvite(<scene>, <player>)`

Saves an invitation for the player and returns the scene id. It does not make them a member: [scenejoin()](/reference/sharpmush-help/scene-write-functions/#scenejoin) does that, using the invitation up. Until then the player may read the scene even when it is hidden, as its members may. A player who already has a seat in the scene is `#-1 That player already participates.`

### sceneuninvite()

<p class="help-since">Since SharpMUSH 1.1.2</p>


`sceneuninvite(<scene>, <player>)`

Withdraws the player's invitation and returns the scene id. On an `invite-only` scene it also takes back their RSVP or watch, which no longer lets them in; a player who joined keeps their seat. A player with none of these is `#-1 That player has no invitation.`

### scenejoin()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`scenejoin(<scene>, <player>)`

Makes the player a member, as `owner` when they own the scene and `participant` otherwise, and returns the scene id. Joining uses up their invitation, and a player who already has a seat stays as they are. It is refused:

- for a private scene that is invite-only, finished or cancelled, unless they own it, are invited, or are already listed in it: `#-1 NOT FOUND`
- for an `invite-only` scene, unless they own it or are invited: `#-1 This scene is invite-only. Ask its owner for an invitation.`
- when every seat is taken: `#-1 This scene has reached its player cap.`

### sceneset()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneset(<scene>, <key>, <value>)`

Sets one key of a scene, as `@scene/set` does, and returns the scene id. The keys and the values they take are in [@scene creating](/reference/sharpmush-help/scene-command/#creating-and-changing-scenes). A value those keys refuse is `#-1` and the reason, such as `#-1 A limited scene needs a player cap.`

### sceneaddpose()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneaddpose(<scene>, <author>, <show as>, <origin>, <type>, <source>, <tags>, <content>)`

Adds a pose at the end of the scene, as `@scene/addpose` does, and returns its id; [@scene poses](/reference/sharpmush-help/scene-command/#writing-poses) explains each argument. `<tags>` is one argument, with the tags separated by spaces. The content keeps its colours and layout. A type that cannot be a pose type is `#-1` and the reason. Live scene views show the pose.

### scenesetpose()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`scenesetpose(<pose id>, <key>, <value>)`

Sets one key of a pose, as `@scene/setpose` does, and returns the pose id. A `type` that cannot be a pose type is `#-1` and the reason.

### sceneeditpose()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneeditpose(<pose id>, <editor>, <content>)`

Replaces the pose's content with a new version, recording `<editor>` as its last editor, and returns the pose id. Versions undone before the edit are dropped. An edit that cannot be made is `#-1` and the reason. Live scene views show the edit.

### sceneundo()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneundo(<pose id>)`<br>
`sceneredo(<pose id>)`

`sceneundo()` shows the pose's version before the current one again, and `sceneredo()` the one after it. Each returns the pose id, or the reason when there is no such version, such as `Already at the oldest version.` Live scene views show the change. [scenepose()](/reference/sharpmush-help/scene-functions/#scenepose) lists the versions as its `edits` field.

### scenemovepose()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`scenemovepose(<pose id>[, <after>])`

Puts the pose right after the pose `<after>`, or first in its scene when `<after>` is empty, and returns the pose id. Two poses of different scenes return `The two poses are not in the same scene.`

### scenedelpose()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`scenedelpose(<pose id>)`

Marks the pose deleted and returns its id. It keeps its place, content and history; see `@scene/delete` in [@scene pose history](/reference/sharpmush-help/scene-command/#pose-history-and-order).

### sceneaddmember()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneaddmember(<scene>, <player>, <role>)`

Adds the player to the scene with `<role>`, or changes their role, keeping their focus and persona, and returns the player's dbref. `owner`, `gm` and `participant` take a seat; when the scene's player cap has none left the result is `#-1 This scene has reached its player cap.`

### sceneunmember()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneunmember(<scene>, <player>)`

Removes the player from the scene, every role they had in it, and returns the scene id.

### scenesetfocus()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`scenesetfocus(<player>[, <scene>])`

Makes the scene the player's current one and returns its id. With no scene it clears their focus and returns nothing.

### sceneshowas()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneshowas(<scene>, <player>, <name>)`

Sets the name the member is shown under in the scene and returns it. An empty name goes back to their own. A player who is not a member is `#-1 NOT FOUND`.

### sceneplot()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`sceneplot(<op>, <plot>[, <id>])`

Works on plots and returns the plot's id. `<op>` is one of:

- `create` or `update`: `<plot>` is `<title>|<description>|<owner>`. With `<id>`, the plot of that id is changed; without it, a new plot is made.
- `link`, `unlink`: `<plot>` is a plot id and `<id>` a scene id, which is filed under the plot or taken out of it. A missing plot or scene is `#-1 NOT FOUND`.

Any other `<op>` is `#-1 BAD ARGUMENT FORMAT TO SCENEPLOT`.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [scene functions](/reference/sharpmush-help/scene-functions/#scene-functions)
- [scene type functions](/reference/sharpmush-help/scene-type-functions/#scene-type-and-detail-functions)

</nav>

