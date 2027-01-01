---
title: "@role"
description: "SharpMUSH documentation for @role"
---

<!-- help-article
{
  "corpus": "help",
  "id": "role-command",
  "lookup": "@role",
  "since": "0.9.0",
  "aliases": ["@roles"],
  "sections": [
    {
      "id": "role-viewing",
      "heading": "Viewing roles",
      "lookup": "@role viewing"
    },
    {
      "id": "role-editing",
      "heading": "Creating and editing roles",
      "lookup": "@role editing"
    },
    {
      "id": "role-permissions",
      "heading": "Setting a role's permissions",
      "lookup": "@role permissions"
    },
    {
      "id": "role-patterns",
      "heading": "Setting permissions by pattern",
      "lookup": "@role patterns"
    },
    {
      "id": "role-limits",
      "heading": "Limiting a role's input and output",
      "lookup": "@role limits"
    },
    {
      "id": "role-assigning",
      "heading": "Assigning roles",
      "lookup": "@role assigning"
    },
    {
      "id": "role-categories",
      "heading": "Role categories",
      "lookup": "@role categories"
    },
    {
      "id": "role-category-changes",
      "heading": "Changing and deleting categories",
      "lookup": "@role category changes"
    },
    {
      "id": "role-rank",
      "heading": "Who may change what",
      "lookup": "@role rank"
    }
  ],
  "redirects": {
    "@role2": "@role editing",
    "@role3": "@role assigning"
  }
}
-->
## @role

<p class="help-since">Since SharpMUSH 0.9.0</p>


@role shows and manages roles: named sets of permissions that decide what an object may do, in the game and in the web portal. See [roles](/reference/sharpmush-help/roles/#roles) for how roles combine. The permissions themselves, the game's own permissions and overrides on one object or account are [@permission](/reference/sharpmush-help/permission-command/#permission).

A role is named by its short name (`moderator`), which is 1 to 32 lowercase letters, digits, `-` and `_`. Its display name, category, colour and priority can change; its short name cannot. A display name is up to 32 characters a player name may use.

Every role is in a role category, which must exist before a role goes in it (see [@role categories](/reference/sharpmush-help/role-command/#role-categories)). The portal's Roles page groups roles by category. The system roles start in `System`, and the starter roles in `Staff`.

- [@role viewing](/reference/sharpmush-help/role-command/#viewing-roles): listing roles, and seeing who holds what
- [@role editing](/reference/sharpmush-help/role-command/#creating-and-editing-roles): creating, deleting and changing a role
- [@role permissions](/reference/sharpmush-help/role-command/#setting-a-roles-permissions): allowing, denying and clearing a role's permissions
- [@role patterns](/reference/sharpmush-help/role-command/#setting-permissions-by-pattern): setting many custom permissions at once
- [@role assigning](/reference/sharpmush-help/role-command/#assigning-roles): giving roles to objects and accounts
- [@role categories](/reference/sharpmush-help/role-command/#role-categories): listing and making role categories
- [@role category changes](/reference/sharpmush-help/role-command/#changing-and-deleting-categories): describing, renaming and deleting a category
- [@role rank](/reference/sharpmush-help/role-command/#who-may-change-what): the role hierarchy, and who may change what

### Viewing roles

`@role[/list]`<br>
`@role[/info] <role>`<br>
`@role/player [<object>]`

`@role` and `@role/list` list every role, highest priority first, with its category. `@role <role>` shows one role: its category, priority, colour, and what it allows and denies. In a client that shows links, a role's name in the list shows that role. `@permission` lists the permissions a role can allow.

`@role/player` shows your own roles and where each comes from, the overrides on you and on your account, and the permissions you hold and lack. `@role/player <object>` shows those of an object you control, or of anyone if you are staff: see [roles seeing](/reference/sharpmush-help/roles/#who-sees-which-roles-someone-holds). `examine` also shows an object's roles and overrides to those who may see them.

Anyone may list roles and look at one.

### Creating and editing roles

`@role/create <role>=<category>[/<display name>]`<br>
`@role/delete <role>`<br>
`@role/rename <role>=<display name>`<br>
`@role/color <role>=<#rrggbb|none>`<br>
`@role/priority <role>=<number>`<br>
`@role/category <role>=<category>`

`@role/create <role>=<category>` makes a new role in that category at priority 1 that allows nothing; give it a display name with `=<category>/<display name>`. Then use `@role/allow` to say what it grants and `@role/priority` to place it.

`@role/rename`, `@role/category`, `@role/color` and `@role/priority` change those fields; `@role/color <role>=none` removes the colour. `@role/delete` removes a role and takes it away from everything that held it.

The system roles (`everyone`, `guest`, `player`, `approved`, `builder`, `royalty`, `wizard` and `god`) cannot be created, deleted or moved, but what they allow can be edited like any other role.

### Examples

```sharp
> @role/create storyteller=Staff/Storyteller
> @role/priority storyteller=14
> @role/allow storyteller=wiki.delete media.admin
```

### Setting a role's permissions

`@role/allow <role>=<permission> [<permission> ...]`<br>
`@role/deny <role>=<permission> [<permission> ...]`<br>
`@role/clear <role>=<permission> [<permission> ...]`

`@role/allow`, `@role/deny` and `@role/clear` set each listed permission on the role to Allow, Deny or neither. A custom permission may also be given as a pattern: see [@role patterns](/reference/sharpmush-help/role-command/#setting-permissions-by-pattern).

### Setting permissions by pattern

`@role/allow <role>=<start>.*`<br>
`@role/deny <role>=<start>.*`<br>
`@role/clear <role>=<start>.*`

A pattern stands for every custom permission whose name starts the same way, those defined later included. `group.*` covers `group.ravens.invite`; `group.ravens.*` covers only the permissions that start with `group.ravens.`.

- A permission the role sets by name comes before a pattern, and a longer pattern before a shorter one. So a role can allow `group.*` and deny `group.ravens.*`.
- A pattern covers only custom permissions. One that would reach a built-in permission, such as `wiki.*` or `game.*`, is refused.
- Only a holder of `game.wizard` may allow a pattern, or clear a Deny that keeps a permission out of one.
- Patterns are for roles. An override names one permission.

`@permission group.*` shows how many permissions a pattern covers, and which roles set it.

### Examples

```sharp
> @role/allow storyteller=scene.*
> @role/deny storyteller=scene.close
> @role/clear storyteller=scene.*
```

### Limiting a role's input and output

`@role/limit <role>=<limit> <value|none|clear>`

Limits how much each player the role is assigned to may send into the game, or have it produce. `<limit>` is `input_limit`, `input_rate`, `output_limit` or `output_rate`; [@throttle limits](/reference/sharpmush-help/throttle-command/#the-four-limits) says what each counts. `none` is no limit, and `clear` leaves the limit to the player's other roles and the game's options. When several of a player's roles set the same limit, the lowest applies.

`everyone`, `player` and `god` take no limits, since they are never assigned: set the game's own in [@config limits](/reference/sharpmush-help/config-limits-command/#config-limits). The `guest` role takes them.

```sharp
> @role/limit newcomer=input_rate 60
Role Newcomer: input_rate is 60 lines a minute.
```

Output: every newcomer may send 60 lines a minute. `@role newcomer` shows it.

### Assigning roles

`@role/assign[/account] <object>=<role>`<br>
`@role/unassign[/account] <object>=<role>`

An object holds the roles assigned to it. A character linked to an account also holds the account's roles, on every character of that account and in the portal.

`@role/assign <object>=<role>` gives the role to the object itself, and `@role/unassign` takes it away. Add `/account` to give or take the role on the account `<player>` is linked to instead.

`@set <object>=WIZARD` and `@set <object>=ROYALTY` assign the `wizard` and `royalty` roles, and `@power <object>=Builder` and `=Guest` the `builder` and `guest` roles, under the same rules.

`approved` is assigned only with `@role`; [isapproved()](/reference/sharpmush-help/isapproved-function/#isapproved) reads it.

Three roles are never assigned: every object holds `everyone`, every player that is not a guest holds `player`, and player #1 holds `god`.

### Examples

```sharp
> @role/assign Ariel=moderator
> @role/assign/account Ariel=helper
> @role/assign Ariel=approved
> @role/unassign Ariel=moderator
```

### Role categories

`@role/categories`<br>
`@role/category/create <category>=<description>`

Each role category has a description of up to 200 characters. A new game has `System`, for the system roles, and `Staff`. `@role/categories` lists them, with how many roles each holds and its description. Custom permissions have a category list of their own; see [@permission categories](/reference/sharpmush-help/permission-command/#permission-categories).

`@role/category/create <category>=<description>` makes one. A name is 1 to 32 characters a player name may use, without `/`; `valid(rolecategory, <name>)` checks one. Names are matched without regard to case. `@role/create` and `@role/category <role>` refuse a category that does not exist, with a reminder to create it first.

### Changing and deleting categories

`@role/category/describe <category>=<description>`<br>
`@role/category/rename <category>=<new name>`<br>
`@role/category/delete <category>`

`@role/category/describe` changes the description, and `@role/category/rename` the name, taking every role in it along. `@role/category/delete` removes an empty category; move its roles elsewhere first. All of these need the `roles.admin` permission.

### Examples

```sharp
> @role/category/create Scenes=People who run and close scenes
> @role/create closer=Scenes/Scene closer
> @role/category/rename Scenes=Scene staff
```

### Who may change what

Every change, here and with [@permission](/reference/sharpmush-help/permission-command/#permission), needs the `roles.admin` permission, and follows Discord's role hierarchy:

- You can create, edit, delete, assign or unassign only roles whose priority is below your own highest role.
- You can change the roles and overrides of an object or account only when its highest role is below yours. You cannot change your own, except that a holder of `game.wizard` may give itself or its own account any role below its highest role, take one away, and set or clear power permissions (`game.see_all` and the like) on itself, as a PennMUSH wizard may `@power` itself. A wizard's own highest role and the roles above it, such as `god`, stay out of its reach.
- You can only allow permissions you hold yourself. A holder of `game.wizard` may also allow any `game.` permission, as a PennMUSH wizard may give any power, any custom permission, and a pattern of them (see [@role patterns](/reference/sharpmush-help/role-command/#setting-permissions-by-pattern)).

As in PennMUSH, an object may give a role it holds to a thing it owns, or take it away, without `roles.admin`.

Player #1 is exempt from all of these. Role priority decides only who may manage roles; it never decides who controls whom.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [roles](/reference/sharpmush-help/roles/#roles)
- [@permission](/reference/sharpmush-help/permission-command/#permission)
- [ROLES()](/reference/sharpmush-help/roles-function/#roles)
- [HASROLE()](/reference/sharpmush-help/hasrole-function/#hasrole)
- [PERMISSION()](/reference/sharpmush-help/permission-function/#permission)
- [@power](/reference/sharpmush-help/power-command/#power)
- [lock keys](/reference/sharpmush-help/lock-keys/#lock-keys)
- [administrative capabilities](/reference/sharpmush-help/capabilities/#administrative-capabilities)
- [security](/reference/sharpmush-help/security/#security)
- [valid()](/reference/sharpmush-help/valid-function/#valid)

</nav>

