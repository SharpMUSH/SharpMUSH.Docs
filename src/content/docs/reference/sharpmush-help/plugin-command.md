---
title: "@plugin"
description: "SharpMUSH documentation for @plugin"
---

<!-- help-article
{
  "corpus": "help",
  "id": "plugin-command",
  "lookup": "@plugin",
  "since": "0.9.0",
  "aliases": [],
  "sections": [
    {"id": "disable-enable", "heading": "Turning a plugin off and on", "lookup": "@plugin disable and enable", "aliases": ["@plugin/disable", "@plugin/enable"]}
  ]
}
-->
## @plugin

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@plugin[/list]`<br>
`@plugin <plugin>`<br>
`@plugin/enable <plugin>`<br>
`@plugin/disable <plugin>`

Needs the `packages.admin` permission. A plugin is compiled C# that adds commands, functions, flags and portal pages to the server; the Scene System is one, shipped with the server. Plugins installed from a plugin package, from a remote or uploaded in the portal's Packages page, sit beside the world on the data volume, so they survive an update of the server's image.

`@plugin` lists every plugin the server found: its version, whether it shipped with the server or came from a package, and its state. `@plugin <plugin>` shows one, with what it adds, which packages need it, and why it did not start if it failed.

- [@plugin disable and enable](/reference/sharpmush-help/plugin-command/#turning-a-plugin-off-and-on): what turning a plugin off removes, and when it stops

### Turning a plugin off and on

`@plugin/disable <plugin>`<br>
`@plugin/enable <plugin>`

`@plugin/disable <plugin>` turns a plugin off. The packages that need it are uninstalled first, after a backup: those that name it under `plugins:` in their package.yaml, and the packages that depend on those. While a plugin is not running, a package that names it cannot be installed, and a package that shipped with the server is not reinstalled. A plugin that only adds commands and functions stops at once. Any other plugin stops at the next restart (`@shutdown/reboot`), because what it registered at start-up stays until then.

`@plugin/enable <plugin>` turns it on again. It starts at the next restart, and the packages that shipped with it are reinstalled then.

### Examples

```sharp
> @plugin
> @plugin/disable scene
Uninstalled scene. Scene System is off. Scene System stops when the server restarts.
> @shutdown/reboot
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@shutdown](/reference/sharpmush-help/shutdown-command/#shutdown)
- [@package](/reference/sharpmush-help/package-command/#package)
- [plugin help](/reference/sharpmush-help/plugin-help/#plugin-help)

</nav>

