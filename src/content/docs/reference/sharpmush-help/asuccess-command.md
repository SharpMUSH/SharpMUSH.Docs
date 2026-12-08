---
title: "@asuccess"
description: "SharpMUSH documentation for @asuccess"
sidebar:
  hidden: true
---

## @asuccess
`@success <object>[=<message>]`<br>
`@osuccess <object>[=<message>]`<br>
`@asuccess <object>[=<action list>]`

For players and things, these attributes contain the message shown to someone who picks up `<object>` with the "get" command, the message shown to others when someone gets `<object>`, and the actions to be taken by `<object>` when someone gets it, respectively.

For exits, they contain the message shown to an object passing through the exit `<object>`, the message shown in the exit's source when someone passes through it, and the actions to be taken by the exit when someone passes through it, respectively.

In all cases, %0 is the dbref of the moving object's original location.

### Example
```sharp
> @success Door=You open the door and step inside.
> @osuccess Door=opens the door and steps inside.
```

```sharp
> @success Box=You pick up the box.
> @osuccess Box=picks up the box.
```


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [get](/reference/sharpmush-help/get/#get)
- [go](/reference/sharpmush-help/go/#go)
- [LOCKING](/reference/sharpmush-help/locking/#locking)
- [SUCCESS](/reference/sharpmush-help/success/#success)
- [failure](/reference/sharpmush-help/failure/#failure)
- [@adrop](/reference/sharpmush-help/adrop-command/#adrop)
- [action lists](/reference/sharpmush-help/action-lists/#action-lists)
- [verbs](/reference/sharpmush-help/verbs/#verbs)

</nav>

