---
title: "World Functions"
description: "SharpMUSH documentation for World Functions"
---

<!-- help-article
{
  "corpus": "help",
  "id": "world-functions",
  "lookup": "world functions",
  "aliases": [],
  "listedIn": ["function list objects"],
  "sections": [
    {"id": "worldmap", "heading": "worldmap()", "lookup": "worldmap()", "aliases": []},
    {"id": "worldcell", "heading": "worldcell()", "lookup": "worldcell()", "aliases": []},
    {"id": "worldway", "heading": "worldway()", "lookup": "worldway()", "aliases": []},
    {"id": "worlddraw", "heading": "worlddraw()", "lookup": "worlddraw()", "aliases": []},
    {"id": "worldroom", "heading": "worldroom()", "lookup": "worldroom()", "aliases": []},
    {"id": "worldplace", "heading": "worldplace()", "lookup": "worldplace()", "aliases": []}
  ]
}
-->
## World Functions

These functions read the places of a world map kept by [@world](/reference/sharpmush-help/world-command/#world). A place is given as x, y and z, and an empty z is 0. A map that is not a world map gives `#-1 NOT A WORLD MAP`, and a place outside the map gives `#-1 BAD PLACE`.

A place whose data hides it reads as bare terrain to anyone who may not examine the map. They see no name, data or room, and only the `render` and `info` keys of its data.

- [worldmap()](/reference/sharpmush-help/worldmap-function/#worldmap): a map's space, sides, ways, levels and painted box
- [worldcell()](/reference/sharpmush-help/worldcell-function/#worldcell): a place's terrain, name, data or id
- [worldway()](/reference/sharpmush-help/worldway-function/#worldway): whether a mover can go one way out of a place
- [worlddraw()](/reference/sharpmush-help/worlddraw-function/#worlddraw): the places around one, drawn as text
- [worldroom()](/reference/sharpmush-help/worldroom-function/#worldroom): the room on a place, lending one if it has none
- [worldplace()](/reference/sharpmush-help/worldplace-function/#worldplace): the place a room stands on

<div hidden>
<a class="help-topic-moved" id="worldmap" href="/reference/sharpmush-help/worldmap-function/" tabindex="-1">worldmap()</a>
<a class="help-topic-moved" id="worldcell" href="/reference/sharpmush-help/worldcell-function/" tabindex="-1">worldcell()</a>
<a class="help-topic-moved" id="worldway" href="/reference/sharpmush-help/worldway-function/" tabindex="-1">worldway()</a>
<a class="help-topic-moved" id="worlddraw" href="/reference/sharpmush-help/worlddraw-function/" tabindex="-1">worlddraw()</a>
<a class="help-topic-moved" id="worldroom" href="/reference/sharpmush-help/worldroom-function/" tabindex="-1">worldroom()</a>
<a class="help-topic-moved" id="worldplace" href="/reference/sharpmush-help/worldplace-function/" tabindex="-1">worldplace()</a>
</div>
