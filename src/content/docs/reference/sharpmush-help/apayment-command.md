---
title: "@apayment"
description: "SharpMUSH documentation for @apayment"
sidebar:
  hidden: true
---

## @apayment
`@payment <object>[=<message>]`<br>
`@opayment <object>[=<message>]`<br>
`@apayment <object>[=<action list>]`

These attributes can be set, but SharpMUSH has no money: "give" never pays an object, so they are never shown or run.

### Example
```sharp
> @payment Collecting Tin=Thank you for your donation!
> @opayment Collecting Tin=makes a donation to charity.
> @apayment Collecting Tin=&%# me=%0 at [time()]
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [give](/reference/sharpmush-help/give/#give)
- [@cost](/reference/sharpmush-help/cost-command/#cost)
- [buy](/reference/sharpmush-help/buy/#buy)
- [MONEY](/reference/sharpmush-help/money/#money)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

