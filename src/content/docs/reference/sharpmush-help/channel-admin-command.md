---
title: "@channel admin"
description: "SharpMUSH documentation for @channel admin"
---

<!-- help-article
{
  "corpus": "help",
  "id": "channel-admin-command",
  "lookup": "@channel admin",
  "aliases": ["@channel/add", "@channel/delete", "@channel/mogrifier", "@channel/chown", "@channel/name", "@channel/rename", "@channel/describe", "@channel/privs", "@channel/wipe", "@channel/decompile"],
  "sections": [
    {"id": "creating", "heading": "Creating, deleting and wiping", "lookup": "@channel admin creating"},
    {"id": "changes", "heading": "Changing a channel", "lookup": "@channel admin changes"},
    {"id": "decompile", "heading": "Decompiling and locks", "lookup": "@channel admin decompile"}
  ]
}
-->
## @channel admin

- `@channel/add <channel>[=<privlist>]`
- `@channel/delete <channel>`
- `@channel/mogrifier <channel>=<object>`
- `@channel/chown <channel>=<player>`
- `@channel/name <channel>=<newname>`
- `@channel/rename <channel>=<newname>`
- `@channel/describe <channel>=<description>`
- `@channel/privs <channel>=<privlist>`
- `@channel/wipe <channel>`
- `@channel/decompile[/brief] <channel>`
- `@clock/join|/speak|/see|/hide|/mod <channel>[=<lock>]`

- [@channel admin creating](/reference/sharpmush-help/channel-admin-command/#creating-deleting-and-wiping): creating, deleting and wiping channels
- [@channel admin changes](/reference/sharpmush-help/channel-admin-command/#changing-a-channel): mogrifier, owner, name, description, privileges
- [@channel admin decompile](/reference/sharpmush-help/channel-admin-command/#decompiling-and-locks): decompiling a channel, and its locks

### Creating, deleting and wiping

`@channel/add` creates a new channel with the privileges in *&lt;privlist&gt;*, the same list `@channel/privs` takes. Without one, the channel takes the privileges the `channel_flags` option lists, which is none unless the game sets it. You may not own more channels than the `max_player_chans` limit allows unless you are staff, and nobody may create one once the game has `max_channels`.

`@channel/delete` removes a channel. Only channel admins can do this.

`@channel/wipe` removes all players from a channel. Only channel admins can do this.

### Changing a channel

`@channel/mogrifier` sets an object to be the channel's mogrifier. Only channel admins can do this. See [mogrifier](/reference/sharpmush-help/mogrifier/#mogrifier) for details.

`@channel/chown` changes the owner of a channel. Only channel admins can do this.

`@channel/name` and `@channel/rename` both rename a channel. Only channel admins can do this.

`@channel/describe` changes a channel's description. Only channel admins can do this.

`@channel/privs` changes a channel's privileges. Only channel admins can do this. See [@CHANNEL PRIVS](/reference/sharpmush-help/channel-privs-command/#channel-privs) for details.

### Decompiling and locks

`@channel/decompile` prints the commands that would recreate the channel: its privileges, owner, mogrifier, locks, description, buffer size and membership. You must be able to decompile the channel. The /brief switch stops before the membership; members hiding on the channel are listed only to someone who could see them on [@channel joining](/reference/sharpmush-help/channel-joining-command/#channel-joining).

Channel locks are managed by the separate `@clock` command, not by a `@channel` switch. See [@CHANNEL CLOCK](/reference/sharpmush-help/channel-clock-command/#channel-clock) for details.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@channel joining](/reference/sharpmush-help/channel-joining-command/#channel-joining)
- [@CHANNEL ADMIN](/reference/sharpmush-help/channel-admin-command/#channel-admin)
- [@CHANNEL CLOCK](/reference/sharpmush-help/channel-clock-command/#channel-clock)
- [@channel/buffer](/reference/sharpmush-help/channel-other-command/#channel-other)

</nav>

