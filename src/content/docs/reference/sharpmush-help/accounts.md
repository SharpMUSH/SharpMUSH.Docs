---
title: "Accounts"
description: "SharpMUSH documentation for Accounts"
---

<!-- help-article
{
  "corpus": "help",
  "id": "accounts",
  "lookup": "accounts",
  "since": "0.9.0",
  "aliases": ["account"],
  "sections": [
    {
      "id": "accounts-claiming",
      "heading": "Claiming a character you already have",
      "lookup": "accounts claiming"
    },
    {
      "id": "accounts-staff",
      "heading": "Linking a character for someone",
      "lookup": "accounts staff"
    },
    {
      "id": "accounts-attributes",
      "heading": "Account attributes",
      "lookup": "accounts attributes"
    },
    {
      "id": "accounts-attribute-permissions",
      "heading": "Who reads and writes account attributes",
      "lookup": "accounts attribute permissions"
    },
    {
      "id": "accounts-attribute-flags",
      "heading": "Attribute flags on an account",
      "lookup": "accounts attribute flags"
    },
    {
      "id": "accounts-attribute-locks",
      "heading": "Account attributes in locks",
      "lookup": "accounts attribute locks"
    },
    {
      "id": "accounts-attribute-keys",
      "heading": "Letting someone write one account attribute",
      "lookup": "accounts attribute keys"
    },
    {
      "id": "accounts-time-zone",
      "heading": "A time zone on an account",
      "lookup": "accounts time zone"
    },
    {
      "id": "accounts-examine",
      "heading": "Examining and decompiling an account",
      "lookup": "accounts examine"
    }
  ]
}
-->
## Accounts

<p class="help-since">Since SharpMUSH 0.9.0</p>


An account is one login for the web portal and the account menu at the connect screen. Characters are linked to it: one account can hold many characters, and each character belongs to at most one account. The account's roles come from its characters, and its characters share the account's roles (see [roles](/reference/sharpmush-help/roles/#roles)).

A character can reach an account four ways:

- `create <character> <password>` at the account menu, or New character on the portal, creates one already linked. See [create](/reference/sharpmush-help/create/#create).
- `claim <character> <password>` at the account menu, `@account/claim <character>=<password>` in the game, or Claim an existing character on the portal, links one that already exists. See [accounts claiming](/reference/sharpmush-help/accounts/#claiming-a-character-you-already-have).
- Staff link one with `@account/link` or the portal's character page. See [accounts staff](/reference/sharpmush-help/accounts/#linking-a-character-for-someone).
- The first person to finish the portal's setup claims character #1.

A character on no account still plays the PennMUSH way, with [connect](/reference/sharpmush-help/connect/#connect) and its own password. Linking it changes nothing about that: its password, its objects and its dbref stay the same.

### Claiming a character you already have

A character made by staff with [@pcreate](/reference/sharpmush-help/pcreate-command/#pcreate), or brought over in a PennMUSH import, has no account. Its holder adds it to theirs by proving they know its password:

- At the connect screen, `login` to the account, then type `claim <character> <password>`. See [claim](/reference/sharpmush-help/claim/#claim).
- In the game, while playing a character on the account, type `@account/claim <character>=<password>`.
- On the portal, open Account, then Claim an existing character, and give the character's name and password.

The character then appears in your list, and [play](/reference/sharpmush-help/play/#play) connects to it.

A character already on another account moves only with that account's password, so you can bring a character over from a second account of your own; its own password is not enough. A character with no password on no account cannot be claimed, since nothing proves who owns it: set one with [@password](/reference/sharpmush-help/password-command/#password) while connected to it, or ask staff to link it.

### Linking a character for someone

Staff link a character to an account without its password, for a player who lost it or a character made for them:

- `@account/link <account>=<character>` in the game (wizards). `@account/unlink <account>=<character>` takes it off again.
- The portal's character page, under Administration, Characters (`players.moderate`): a character on no account shows a field for the account to link it to. Unlink is on the same page.

A character on another account has to be unlinked from it first. The account takes on the character's roles, so only God links God and only a wizard links a wizard. Both are recorded in the audit log.

Softcode reads links with [account()](/reference/sharpmush-help/account-function/#account) and [accountchars()](/reference/sharpmush-help/accountchars-function/#accountchars), and hears about them through the player\`link and player\`unlink events (see [events](/reference/sharpmush-help/events/#events)).

### Account attributes

An account keeps attributes of its own on `#acct:<key>`, which `account(<player>)` returns. Use them for what belongs to the player rather than to one character: experience shared between alts, a badge, a staff note. The reference is not an object: it has no dbref, flags, location or owner of its own, and no code runs on it, so `u()`, [@trigger](/reference/sharpmush-help/trigger-command/#trigger) and `$`-commands never reach it. Only the attribute commands and functions find it: `&`, [@set](/reference/sharpmush-help/set-command/#set) (attributes only), [@atrlock](/reference/sharpmush-help/atrlock-command/#atrlock), [@wipe](/reference/sharpmush-help/wipe-command/#wipe), [@cpattr](/reference/sharpmush-help/cpattr-command/#cpattr), [@mvattr](/reference/sharpmush-help/cpattr-command/#cpattr), [@edit](/reference/sharpmush-help/edit-command/#edit), [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown), [examine](/reference/sharpmush-help/examine/#examine), [@decompile](/reference/sharpmush-help/decompile-command/#decompile), [get()](/reference/sharpmush-help/get-function/#get), [xget()](/reference/sharpmush-help/get-function/#get), [default()](/reference/sharpmush-help/default-function/#default), [lattr()](/reference/sharpmush-help/lattr-function/#lattr), [nattr()](/reference/sharpmush-help/nattr-function/#nattr), [hasattr()](/reference/sharpmush-help/hasattr-function/#hasattr), [hasflag()](/reference/sharpmush-help/hasflag-function/#hasflag) (`#acct:<key>/<attribute>`), [lflags()](/reference/sharpmush-help/lflags-function/#lflags), [set()](/reference/sharpmush-help/set-function/#set), [attrib_set()](/reference/sharpmush-help/attrib_set-function/#attrib_set) and [wipe()](/reference/sharpmush-help/wipe-function/#wipe).

In the portal's Softcode Editor, search for `account(*<name>)` to open an account's attributes.

Example:
```sharp
> &XP account(*Ariel)=10
> think get(account(*Brand)/XP)
```
Output: 10, when Ariel and Brand are on the same account.

Example:
```sharp
> think lattr(account(me))
```
Output: the names of your account's attributes that you may see, such as XP BADGE.

See [accounts attribute permissions](/reference/sharpmush-help/accounts/#who-reads-and-writes-account-attributes) for who may read and write them, and [preferences](/reference/sharpmush-help/preferences/#preferences) for the player preferences packages keep here.

### Who reads and writes account attributes

Two permissions decide it, and the built-in roles hold them:

```text
Who                                      Reads  Writes
wizard role                              yes    yes
moderator role (players.moderate)        yes    yes
royalty and helper roles (players.view)  yes    no
the account's own characters             yes    yes
objects those characters own             yes    no
anyone else                              no     no
```

A guest reads only `visual` attributes, even on its own account, and writes none. Staff keep an attribute from the account's characters with [@attribute](/reference/sharpmush-help/attribute-command/#attribute): `@attribute/lock/write` leaves it to those who pass the key (see [attribute keys](/reference/sharpmush-help/attribute-keys/#attribute-keys)), and `@attribute/access/retroactive <attribute>=wizard` to `game.wizard` (without `/retroactive` it flags only copies set afterwards). To let more people read every account, allow `players.view` on a role or on one object; to let them write, allow `players.moderate`. See [@role permissions](/reference/sharpmush-help/role-command/#setting-a-roles-permissions) and [@permission](/reference/sharpmush-help/permission-command/#permission).

Example:
```sharp
> @role/create xpclerk=Staff/XP clerk
> @role/allow xpclerk=players.moderate
> @role/assign *Morgan=xpclerk
```
Output: Morgan can now set and clear any account's attributes.

Attribute flags narrow this further; see [accounts attribute flags](/reference/sharpmush-help/accounts/#attribute-flags-on-an-account).

### Attribute flags on an account

Attribute flags and the attribute table work as on an object:

- `mortal_dark` keeps an attribute from everyone without `game.wizard`, moderators and royalty included.
- `wizard` lets only holders of `game.wizard` change it, so a moderator cannot.
- `visual` lets anyone read it, characters on other accounts included.
- `nearby` keeps it from everyone but those who may read the account anyway: an account is in no room, so nobody is near it.
- [@atrlock](/reference/sharpmush-help/atrlock-command/#atrlock) and the `locked` flag work as they do on an object.
- [@attribute](/reference/sharpmush-help/attribute-command/#attribute) defaults apply: `@attribute/access WIZNOTE=mortal_dark` makes every new WIZNOTE on an account mortal_dark, and an `@attribute/enum` limits its values.

Example:
```sharp
> &BIO account(*Ariel)=Plays since 2019.
> @set account(*Ariel)/BIO=visual
```
Output: anyone can now read the account's BIO with get().

### Account attributes in locks

A character holds its account's roles. So `@role/assign/account <player>=<role>` reaches every character on the account, and a `role^<role>` lock passes for each of them. A `perm^<permission>` lock works the same way.

Example:
```sharp
> @role/assign/account *Ariel=veteran
> @lock/enter Club=role^veteran
```
Output: Ariel and every other character on Ariel's account may enter the Club.

An attribute lock such as `XP:>5` reads the character trying the lock, not its account. To test an account attribute, use an evaluation lock. The lock runs as the locked object, so give that object `players.view`; without it, [account()](/reference/sharpmush-help/account-function/#account) and [get()](/reference/sharpmush-help/get-function/#get) refuse it.

Example:
```sharp
> &CANPASS Gate=[gte(get(account(%#)/XP), 5)]
> @lock Gate=CANPASS/1
> @permission/allow Gate=players.view
> think elock(Gate, *Ariel)
```
Output: 1 when Ariel's account has an XP of 5 or more, otherwise 0. A character on no account always fails.

### Letting someone write one account attribute

`players.moderate` lets someone set and clear every attribute on every account. To let them write only one, staff give the attribute a write key in the attribute table (see [attribute keys](/reference/sharpmush-help/attribute-keys/#attribute-keys)):

```sharp
> @role/create xpclerk=Staff/XP clerk
> @role/allow xpclerk=players.view
> @role/assign *Morgan=xpclerk
> @attribute/access XP=none
> @attribute/lock/write XP=role^xpclerk
> &XP account(*Ariel)=15
```
Output: Morgan may now set the XP of every account, and of every object. Morgan may not clear it, change its flags, or set any other account attribute. The account's own characters fail the key, so they cannot set or clear their XP.

The key covers the write. Naming another character's account with [account()](/reference/sharpmush-help/account-function/#account), as Morgan does in the last line, needs `players.view`, which the role's first permission gives. It also lets Morgan read every account attribute.

A read key works the same way for reading. A `role^` or `perm^` key passes for every character holding that role or permission, through its account too. An evaluation key such as `CHECK/1` never passes on an account, which runs no code.

### A time zone on an account

A TZ attribute on an account is the time zone of every character on it that has no TZ of its own: [time()](/reference/sharpmush-help/time-function/#time), [timefmt()](/reference/sharpmush-help/timefmt-function/#timefmt), [convsecs()](/reference/sharpmush-help/convsecs-function/#convsecs), [convtime()](/reference/sharpmush-help/convtime-function/#convtime) and [dateparse()](/reference/sharpmush-help/dateparse-function/#dateparse) read it, and [timezone()](/reference/sharpmush-help/timezone-function/#timezone) names it. See [timezones accounts](/reference/sharpmush-help/timezones/#time-zones-on-accounts).

### Examining and decompiling an account

`examine #acct:<key>` shows the account and then its attributes. The username is shown only to holders of `players.view`, as [account()](/reference/sharpmush-help/account-function/#account) gives it. `examine/mortal` leaves out the username, `examine/brief` the attributes, and `examine #acct:<key>/<pattern>` shows only the matching attributes.

Example:
```sharp
> examine #acct:3
```
Output:
```text
Account 3(#acct:3)
Username: ariel-plays
Characters: Ariel(#12Pc), Brand(#40P)
XP [#1]: 10
```

[@decompile](/reference/sharpmush-help/decompile-command/#decompile) writes only the commands that set the account's attributes, naming it by its reference. Run them with another account's reference to copy them.

Example:
```sharp
> @decompile #acct:3
```
Output:
```text
&XP #acct:3=10
@set #acct:3/XP=locked
```

Anyone who may not read the account is refused both: "Permission denied. #acct:3 is not your account, and you need the players.view permission."

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [claim](/reference/sharpmush-help/claim/#claim)
- [create](/reference/sharpmush-help/create/#create)
- [login](/reference/sharpmush-help/login/#login)
- [@account](/reference/sharpmush-help/account-command/#account)
- [ACCOUNT()](/reference/sharpmush-help/account-function/#account)
- [ACCOUNTCHARS()](/reference/sharpmush-help/accountchars-function/#accountchars)
- [roles](/reference/sharpmush-help/roles/#roles)

</nav>

