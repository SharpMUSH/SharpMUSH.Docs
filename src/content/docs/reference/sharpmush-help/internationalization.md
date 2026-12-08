---
title: "Internationalization"
description: "SharpMUSH documentation for Internationalization"
sidebar:
  hidden: true
---

## Internationalization

<p class="help-since">Since SharpMUSH 0.9.0</p>

SharpMUSH supports Unicode: server strings use UTF-16 internally, and network
text supports UTF-8. The `accent()` and `stripaccents()` functions and the
NOACCENTS flag provide compatibility with older clients. See [unicode](/reference/sharpmush-help/unicode/#unicode).

Server messages use the existing locale-based resource system. The portal has
its own translated resources and language picker. Help translations use
locale-specific corpus directories, falling back to the neutral help source
when a translated lookup is unavailable. Command and function aliases can
provide translated names without duplicating their implementation.

Date/time formatting and string collation use the applicable locale facilities.
Choose a locale through the existing player and portal preferences; do not assume
that setting a process environment variable translates every presentation.
