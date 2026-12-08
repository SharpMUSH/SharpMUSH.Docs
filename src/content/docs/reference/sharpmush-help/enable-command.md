---
title: "@enable"
description: "SharpMUSH documentation for @enable"
sidebar:
  hidden: true
---

## @enable

<p class="help-since">Since SharpMUSH 0.9.0</p>

`@enable <option>`<br>
`@disable <option>`

These wizard-only commands change any boolean @config option (see [@config parameters](/reference/sharpmush-help/config-parameters-command/#config-parameters) for a list), answering "Enabled." or "Disabled.". An option that is not on/off, or that @config/set cannot change, is refused.

`@enable <option>` is the same thing as `@config/set <option>=yes`<br>
`@disable <option>` is the same thing as `@config/set <option>=no`

Like @config/set, the change is stored and lasts across restarts.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@config](/reference/sharpmush-help/config-command/#config)

</nav>

