---
title: "terminal"
description: "SharpMUSH documentation for terminal"
sidebar:
  hidden: true
---

## terminal
`SOCKSET terminal=<name|auto>`<br>
`@SOCKSET [me|<descriptor>]=terminal,<name|auto>`

SharpMUSH works out which terminal you use from the first terminal type your client reports (its own name), or from its answer when you use 'SOCKSET graphics=detect' (or 'SOCKSET graphics=auto' on a terminal SharpMUSH knows). That decides which links are sent (see [HYPERLINKS](/reference/sharpmush-help/hyperlinks/#hyperlinks)) and, once pictures are on, how they are drawn (see [GRAPHICS](/reference/sharpmush-help/graphics/#graphics)). Most clients report a generic type such as xterm or xterm-256color, which names no terminal.

Naming your terminal here tells SharpMUSH what it is, for one that does not say (Windows Terminal never does). 'auto' goes back to what your client reported. SOCKSET shows the terminal in use, as "auto (&lt;terminal&gt;)" when you have not named one.

The terminals SharpMUSH knows:

- kitty, ghostty, wezterm, iterm2, konsole, foot, xterm, windows-terminal, mintty, vscode (Visual Studio Code's terminal), contour, rio, mlterm, alacritty, vte (GNOME Terminal, Tilix, Terminator and other VTE terminals), tmux

Example:
```sharp
> SOCKSET terminal=windows-terminal
Terminal set to 'windows-terminal'
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [GRAPHICS](/reference/sharpmush-help/graphics/#graphics)
- [ANIMATION](/reference/sharpmush-help/animation/#animation)
- [HYPERLINKS](/reference/sharpmush-help/hyperlinks/#hyperlinks)
- [@SOCKSET](/reference/sharpmush-help/sockset-command/#sockset)

</nav>

