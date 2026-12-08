---
title: "themes()"
description: "SharpMUSH documentation for themes()"
sidebar:
  hidden: true
---

## themes()

<p class="help-since">Since SharpMUSH 0.9.0</p>


`themes()`

The names of the themes the game offers, for the `"theme"` layout option, [@THEME](/reference/sharpmush-help/theme-command/#theme) and the `layout_theme` game option: the built-in ones staff have not disabled, then those staff added (see [@THEME/LIST](/reference/sharpmush-help/theme-command/#the-games-themes)).

The built-in ones are `sharpmush`, the portal's teal on black, which a game is drawn in unless its `layout_theme` says otherwise; the web portal's themes, under the names the portal gives them: `phosphor daylight directive directive-light magical-girl shojo idol slice-of-life shonen sports mechmachine isekai yokai comic-book rubber-hose eighties-cartoon cyberpunk synthwave space-opera starship-console real-robot super-robot heart-realm crystal-epic crystal-epic-16bit calling-card jrpg adventurers-handbook trailblazer gothic-punk dragonrider fleet-command gaslight desert-planet arcane-academy steampunk frontier wasteland archivist arena ashen relic-slate precinct wild-tamer data-partner vermilion-court three-realms torii inkwash modern-japan modern-japan-night lumen-grid jovian`, and one dark and one light for each kind of colour blindness: `protan-dark protan-light deutan-dark deutan-light tritan-dark tritan-light mono-dark mono-light`; `terminal`, which uses the sixteen standard colours each client draws in its own palette; one for each genre a game can name in its MSSP settings, each with its own border, title ornaments, bullet and gauge as well as colours (see [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes)): `fantasy historical horror modern mystery romance science-fiction spiritual`; and well-known colour schemes: `catppuccin-mocha catppuccin-latte dracula gruvbox-dark nord solarized-dark solarized-light tokyo-night`.

### Example
```sharp
> think first(themes())
sharpmush
```

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [THEME()](/reference/sharpmush-help/theme-function/#theme)
- [SWATCH()](/reference/sharpmush-help/swatch-function/#swatch)
- [LAYOUT THEMES](/reference/sharpmush-help/layout-themes/#layout-themes)
- [@THEME/LIST](/reference/sharpmush-help/theme-command/#the-games-themes)
- [@THEME](/reference/sharpmush-help/theme-command/#theme)

</nav>

