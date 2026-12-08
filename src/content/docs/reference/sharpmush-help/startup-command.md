---
title: "@startup"
description: "SharpMUSH documentation for @startup"
sidebar:
  hidden: true
---

## @startup
`@startup <object>[=<action list>]`

Sets the list of actions on `<object>` that will happen whenever the MUSH is restarted. This lets you start up objects that need to be running continuously. It is also useful for setting up @functions and @hooks, which are not saved across restarts.

@startup is also triggered when an object is @restarted or @undestroyed. When the `startups` option is off, the server does not run any @startup when it starts; @restart still does.

Note that @startups are NEVER inherited from parent objects.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@restart](/reference/sharpmush-help/restart-command/#restart)
- [@undestroy](/reference/sharpmush-help/undestroy-command/#undestroy)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [@function](/reference/sharpmush-help/function-command/#function)
- [@command](/reference/sharpmush-help/command/#command)
- [@hook](/reference/sharpmush-help/hook/#hook)
- [@unrecycle](/reference/sharpmush-help/undestroy-command/#undestroy)

</nav>

