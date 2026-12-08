---
title: "Attributes Overview"
description: "SharpMUSH documentation for Attributes Overview"
---

<!-- help-article
{
  "corpus": "help",
  "id": "attributes",
  "lookup": "attributes",
  "aliases": [
    "ATTRIBUTES LIST",
    "ATTRIBUTE LIST"
  ],
  "sections": [
    {
      "id": "attribute-contents",
      "heading": "Attribute contents",
      "lookup": "attributes attribute contents"
    },
    {
      "id": "abbreviating-names",
      "heading": "Abbreviating names",
      "lookup": "attributes abbreviating names"
    },
    {
      "id": "attribute-ownership",
      "heading": "Attribute ownership",
      "lookup": "attributes attribute ownership"
    }
  ],
  "redirects": {
    "ATTRIBUTES2": "attributes attribute contents",
    "ATTRIBUTES3": "attributes abbreviating names",
    "ATTRIBUTES4": "attributes attribute ownership"
  }
}
-->
## Attributes

Attributes with (*) after them are special, cannot be set by players, and may only be visible to wizards or admin. For those attributes, there is no @-command, so you can just type 'help `<attribute name>`' for help. For all other attributes, type 'help @`<attribute name>`' for help.

Standard Attributes: (see `@list/attribs` for the complete list)

|                |              |                  |                |                |
|----------------|--------------|------------------|----------------|----------------|
| [@AAHEAR](/reference/sharpmush-help/ahear-command/#ahear)      | [@ACLONE](/reference/sharpmush-help/aclone-command/#aclone)    | [@ACONNECT](/reference/sharpmush-help/aconnect-command/#aconnect)      | [@ADESCRIBE](/reference/sharpmush-help/adescribe-command/#adescribe)   | [@ADISCONNECT](/reference/sharpmush-help/adisconnect-command/#adisconnect) |
| [@ADROP](/reference/sharpmush-help/adrop-command/#adrop)       | [@AEFAIL](/reference/sharpmush-help/aefail-command/#aefail)    | [@AENTER](/reference/sharpmush-help/aenter-command/#aenter)        | [@AFAILURE](/reference/sharpmush-help/afailure-command/#afailure)    | [@AHEAR](/reference/sharpmush-help/ahear-command/#ahear)       |
| [@ALEAVE](/reference/sharpmush-help/leave-command/#leave)      | [@ALFAIL](/reference/sharpmush-help/lfail-command/#lfail)    | [@AMHEAR](/reference/sharpmush-help/ahear-command/#ahear)        | [@AMOVE](/reference/sharpmush-help/move-command/#move)       | [@APAYMENT](/reference/sharpmush-help/apayment-command/#apayment)    |
| [@ASUCCESS](/reference/sharpmush-help/asuccess-command/#asuccess)    | [@AWAY](/reference/sharpmush-help/away-command/#away)      | [@CHARGES](/reference/sharpmush-help/charges-command/#charges)       | [@COST](/reference/sharpmush-help/cost-command/#cost)        | [@DESCRIBE](/reference/sharpmush-help/describe-command/#describe)    |
| [@DROP](/reference/sharpmush-help/adrop-command/#adrop)        | [@EALIAS](/reference/sharpmush-help/ealias-command/#ealias)    | [@EFAIL](/reference/sharpmush-help/aefail-command/#aefail)         | [@ENTER](/reference/sharpmush-help/aenter-command/#aenter)       | [@FAILURE](/reference/sharpmush-help/afailure-command/#afailure)     |
| [@FORWARDLIST](/reference/sharpmush-help/forwardlist-command/#forwardlist) | [@HAVEN](/reference/sharpmush-help/haven-command/#haven)     | [@IDESCRIBE](/reference/sharpmush-help/idescribe-command/#idescribe)     | [@IDLE](/reference/sharpmush-help/idle-command/#idle)        | [@LALIAS](/reference/sharpmush-help/ealias-command/#ealias)      |
| [LAST](/reference/sharpmush-help/last/#last) (*)     | [LASTIP](/reference/sharpmush-help/lastsite/#lastsite) (*) | [LASTLOGOUT](/reference/sharpmush-help/last/#last) (*) | [LASTSITE](/reference/sharpmush-help/lastsite/#lastsite) (*) | [@LEAVE](/reference/sharpmush-help/leave-command/#leave)       |
| [@LFAIL](/reference/sharpmush-help/lfail-command/#lfail)       | [@LISTEN](/reference/sharpmush-help/listen-command/#listen)    | [@MOVE](/reference/sharpmush-help/move-command/#move)          | [@ODESCRIBE](/reference/sharpmush-help/adescribe-command/#adescribe)   | [@ODROP](/reference/sharpmush-help/adrop-command/#adrop)       |
| [@OEFAIL](/reference/sharpmush-help/aefail-command/#aefail)      | [@OENTER](/reference/sharpmush-help/aenter-command/#aenter)    | [@OFAILURE](/reference/sharpmush-help/afailure-command/#afailure)      | [@OLEAVE](/reference/sharpmush-help/leave-command/#leave)      | [@OLFAIL](/reference/sharpmush-help/lfail-command/#lfail)      |
| [@OMOVE](/reference/sharpmush-help/move-command/#move)       | [@OPAYMENT](/reference/sharpmush-help/apayment-command/#apayment)  | [@OSUCCESS](/reference/sharpmush-help/asuccess-command/#asuccess)      | [@OXENTER](/reference/sharpmush-help/aenter-command/#aenter)     | [@OXLEAVE](/reference/sharpmush-help/leave-command/#leave)     |
| [@OXMOVE](/reference/sharpmush-help/move-command/#move)      | [@PAYMENT](/reference/sharpmush-help/apayment-command/#apayment)   | [QUEUE](/reference/sharpmush-help/queue/#queue) (*)      | [RQUOTA](/reference/sharpmush-help/rquota/#rquota) (*)   | [@RUNOUT](/reference/sharpmush-help/charges-command/#charges)      |
| [@SEX](/reference/sharpmush-help/sex-command/#sex)         | [@STARTUP](/reference/sharpmush-help/startup-command/#startup)   | [@SUCCESS](/reference/sharpmush-help/asuccess-command/#asuccess)       | TFPREFIX       |                |

### Attribute contents

An attribute is part of the code on an object that makes it unique. An attribute can contain any sort of text -- from a single word, to a long paragraph, to a piece of MUSHcode. Some attributes are standard in SharpMUSH. That means that their effects are pre-set.

Standard attributes can be set using one of the following commands:<br>
    @`<attribute name>` `<object>`=`<content>`<br>
    `@set` `<object>`=`<attribute name>`:`<content>`<br>
    &`<attribute name>` `<object>`=`<content>`

It is also possible to have non-standard attributes, which can be named anything you like. Please see [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes) for more information on those.

### Abbreviating names

Any attribute name can be shortened, but a shorter forms run the risk of conflicting with other attribute names. This could result in you setting an unwanted attribute.

For example:
  ```sharp
    @adesc me=think %n looks at you.
  ```
will set your ADESCRIBE attribute just as
  ```sharp
    @adescribe`me=think %n looks at you.
  ```
would.

To see the attributes that are set on you or on any of the objects you own, you should use the "examine" command. See [examine](/reference/sharpmush-help/examine/#examine).

### Attribute ownership

Attributes can be owned by someone other than the object they are set on. This allows the person to change the content of just that attribute while not the rest of the object. Attributes can also be locked, which prevents them from being changed by anyone.

In addition to the standard attributes with pre-set effects, there are some special attributes that date from the days before you could set non-standard attributes with any name you wanted. These are the attributes VA-VZ, WA-WZ, XA-XZ. These attributes have no pre-set effects, and were just to allow players to store any text or MUSHcode that they wished in those attributes. Now that non-standard attributes are available, it is highly recommended that you instead use them, since you can use longer and descriptive names for attributes, which makes it much easier to examine and work on objects.

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ATTRIB-OWNERSHIP](/reference/sharpmush-help/attribute-ownership/#attribute-ownership)
- [@set](/reference/sharpmush-help/set-command/#set)
- [examine](/reference/sharpmush-help/examine/#examine)
- [@atrchown](/reference/sharpmush-help/atrchown-command/#atrchown)
- [@atrlock](/reference/sharpmush-help/atrlock-command/#atrlock)
- [HASATTR()](/reference/sharpmush-help/hasattr-function/#hasattr)
- [GET()](/reference/sharpmush-help/get-function/#get)
- [V()](/reference/sharpmush-help/v-function/#v)
- [NON-STANDARD ATTRIBUTES](/reference/sharpmush-help/non-standard-attributes/#non-standard-attributes)
- [SETTING-ATTRIBUTES](/reference/sharpmush-help/setting-attributes/#setting-attributes)
- [attribute trees](/reference/sharpmush-help/attribute-trees/#attribute-trees)

</nav>

