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
    {"id": "scenecreate", "heading": "scenecreate()", "lookup": "scenecreate()", "aliases": []},
    {"id": "sceneinvite", "heading": "sceneinvite()", "lookup": "sceneinvite()", "aliases": []},
    {"id": "sceneuninvite", "heading": "sceneuninvite()", "lookup": "sceneuninvite()", "aliases": []},
    {"id": "scenejoin", "heading": "scenejoin()", "lookup": "scenejoin()", "aliases": []},
    {"id": "sceneset", "heading": "sceneset()", "lookup": "sceneset()", "aliases": []},
    {"id": "sceneaddpose", "heading": "sceneaddpose()", "lookup": "sceneaddpose()", "aliases": []},
    {"id": "scenesetpose", "heading": "scenesetpose()", "lookup": "scenesetpose()", "aliases": []},
    {"id": "sceneeditpose", "heading": "sceneeditpose()", "lookup": "sceneeditpose()", "aliases": []},
    {"id": "sceneundo", "heading": "sceneundo()", "lookup": "sceneundo()", "aliases": ["sceneredo()"]},
    {"id": "scenemovepose", "heading": "scenemovepose()", "lookup": "scenemovepose()", "aliases": []},
    {"id": "scenedelpose", "heading": "scenedelpose()", "lookup": "scenedelpose()", "aliases": []},
    {"id": "sceneaddmember", "heading": "sceneaddmember()", "lookup": "sceneaddmember()", "aliases": []},
    {"id": "sceneunmember", "heading": "sceneunmember()", "lookup": "sceneunmember()", "aliases": []},
    {"id": "scenesetfocus", "heading": "scenesetfocus()", "lookup": "scenesetfocus()", "aliases": []},
    {"id": "sceneshowas", "heading": "sceneshowas()", "lookup": "sceneshowas()", "aliases": []},
    {"id": "sceneplot", "heading": "sceneplot()", "lookup": "sceneplot()", "aliases": []}
  ]
}
-->
## Scene Write Functions

These functions change the Scene System's records, as [@scene](/reference/sharpmush-help/scene-command/#scene) does. Only wizards may use them, and they return `#-1 SIDE EFFECTS DISABLED FOR THIS FUNCTION` while the game turns side-effect functions off (see [@config](/reference/sharpmush-help/config-command/#config)). They check nothing else: the scene package's commands decide who may do what. A player or a room may be named by name, `me`, `here` or dbref. A missing scene or pose is `#-1 NOT FOUND`.

- [scenecreate()](/reference/sharpmush-help/scenecreate-function/#scenecreate): make a scene
- [sceneinvite()](/reference/sharpmush-help/sceneinvite-function/#sceneinvite): invite a player to a scene
- [sceneuninvite()](/reference/sharpmush-help/sceneuninvite-function/#sceneuninvite): withdraw a player's invitation
- [scenejoin()](/reference/sharpmush-help/scenejoin-function/#scenejoin): let a player join a scene
- [sceneset()](/reference/sharpmush-help/sceneset-function/#sceneset): set one key of a scene
- [sceneaddpose()](/reference/sharpmush-help/sceneaddpose-function/#sceneaddpose): add a pose
- [scenesetpose()](/reference/sharpmush-help/scenesetpose-function/#scenesetpose): set one key of a pose
- [sceneeditpose()](/reference/sharpmush-help/sceneeditpose-function/#sceneeditpose): edit a pose's content
- [sceneundo()](/reference/sharpmush-help/sceneundo-function/#sceneundo): step a pose back or forward through its versions
- [scenemovepose()](/reference/sharpmush-help/scenemovepose-function/#scenemovepose): move a pose
- [scenedelpose()](/reference/sharpmush-help/scenedelpose-function/#scenedelpose): delete a pose
- [sceneaddmember()](/reference/sharpmush-help/sceneaddmember-function/#sceneaddmember): add a member or change their role
- [sceneunmember()](/reference/sharpmush-help/sceneunmember-function/#sceneunmember): remove a member
- [scenesetfocus()](/reference/sharpmush-help/scenesetfocus-function/#scenesetfocus): set or clear a player's current scene
- [sceneshowas()](/reference/sharpmush-help/sceneshowas-function/#sceneshowas): set a member's name in a scene
- [sceneplot()](/reference/sharpmush-help/sceneplot-function/#sceneplot): make, change, link and unlink plots

<div hidden>
<a class="help-topic-moved" id="scenecreate" href="/reference/sharpmush-help/scenecreate-function/" tabindex="-1">scenecreate()</a>
<a class="help-topic-moved" id="sceneinvite" href="/reference/sharpmush-help/sceneinvite-function/" tabindex="-1">sceneinvite()</a>
<a class="help-topic-moved" id="sceneuninvite" href="/reference/sharpmush-help/sceneuninvite-function/" tabindex="-1">sceneuninvite()</a>
<a class="help-topic-moved" id="scenejoin" href="/reference/sharpmush-help/scenejoin-function/" tabindex="-1">scenejoin()</a>
<a class="help-topic-moved" id="sceneset" href="/reference/sharpmush-help/sceneset-function/" tabindex="-1">sceneset()</a>
<a class="help-topic-moved" id="sceneaddpose" href="/reference/sharpmush-help/sceneaddpose-function/" tabindex="-1">sceneaddpose()</a>
<a class="help-topic-moved" id="scenesetpose" href="/reference/sharpmush-help/scenesetpose-function/" tabindex="-1">scenesetpose()</a>
<a class="help-topic-moved" id="sceneeditpose" href="/reference/sharpmush-help/sceneeditpose-function/" tabindex="-1">sceneeditpose()</a>
<a class="help-topic-moved" id="sceneundo" href="/reference/sharpmush-help/sceneundo-function/" tabindex="-1">sceneundo()</a>
<a class="help-topic-moved" id="scenemovepose" href="/reference/sharpmush-help/scenemovepose-function/" tabindex="-1">scenemovepose()</a>
<a class="help-topic-moved" id="scenedelpose" href="/reference/sharpmush-help/scenedelpose-function/" tabindex="-1">scenedelpose()</a>
<a class="help-topic-moved" id="sceneaddmember" href="/reference/sharpmush-help/sceneaddmember-function/" tabindex="-1">sceneaddmember()</a>
<a class="help-topic-moved" id="sceneunmember" href="/reference/sharpmush-help/sceneunmember-function/" tabindex="-1">sceneunmember()</a>
<a class="help-topic-moved" id="scenesetfocus" href="/reference/sharpmush-help/scenesetfocus-function/" tabindex="-1">scenesetfocus()</a>
<a class="help-topic-moved" id="sceneshowas" href="/reference/sharpmush-help/sceneshowas-function/" tabindex="-1">sceneshowas()</a>
<a class="help-topic-moved" id="sceneplot" href="/reference/sharpmush-help/sceneplot-function/" tabindex="-1">sceneplot()</a>
</div>
