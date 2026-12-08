---
title: "@respond"
description: "SharpMUSH documentation for @respond"
---

<!-- help-article
{
  "corpus": "help",
  "id": "respond",
  "lookup": "@respond",
  "since": "0.9.0",
  "aliases": [
    "@RESPOND/TYPE",
    "@RESPOND/HEADER"
  ],
  "sections": [
    {
      "id": "examples",
      "heading": "Response examples",
      "lookup": "@respond examples"
    },
    {
      "id": "requirements",
      "heading": "Response requirements",
      "lookup": "@respond requirements"
    }
  ],
  "redirects": {
    "@RESPOND2": "@respond examples",
    "@RESPOND3": "@respond requirements"
  }
}
-->
## @respond

<p class="help-since">Since SharpMUSH 0.9.0</p>


`@respond <code> <text>`<br>
`@respond/type <content-type>`<br>
`@respond/header <name>=<value>`

Within the context of an HTTP Player connection, `@respond` is used to modify the headers sent back to the HTTP client.

If an attribute exists, Penn defaults to **200 OK**, and Content-Type **"text/plain"**

- `@respond <code> <text>` changes the 1st line sent to the client (200 OK)
- `@respond/type <text>` replaces the current Content-Type header. (text/plain)
- `@respond/header <name>=<value>` adds a new Header. This can't be undone, as it's appended to a buffer. So you can add multiple headers w/ same name.

`@respond` commands are **not** required to be run before any output is sent to the player. For Content-Length purposes, Penn buffers all output before the `@include` finishes.

If `@respond` is run outside of an HTTP Context, the enactor will see "(HTTP): ..." for debugging, but it isn't buffered for output as if it was an active http request.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@respond examples](/reference/sharpmush-help/respond/#response-examples)
- [@respond requirements](/reference/sharpmush-help/respond/#response-requirements)
- [http](/reference/sharpmush-help/http/#http)

</nav>


### Response examples

`@respond` examples:

To modify the response code:

```sharp
> @respond 200 OK
> @respond 404 Not Found
```

To change the Content Type:

```sharp
> @respond/type application/json
> @respond/type text/html
```

**Note**: `@respond/type` is not syntactic sugar for \`@respond/header Content-Type\`. An HTTP `@respond` typically should only have one content-type, and `@respond/type` overrides it. Using `@respond/header` to add Content-Type will create a second header named Content-Type.

Add Headers:
```sharp
> @respond/header X-Powered-By=MUSHCode
> @respond/header Cache-Control=no-store
```

Adding a Content-Length header is not allowed - SharpMUSH calculates it from the output before sending.

### Response requirements

To vaguely comply with most HTTP requirements:

`@respond <code> <text>`
- *&lt;code&gt;* must be 3 digits, followed by a space, then printable ascii text
- Total length must be < 40 characters
- This will be prepended by HTTP/1.1 when sent back to the client

`@respond/header <name>: <value>`
- *&lt;name&gt;* must be printable ascii characters (No accents, no %r)
- *&lt;value&gt;* must be printable, but accents allowed (No %r)

`@respond/type <ctype>`
- *&lt;ctype&gt;* should be alphanumeric, +, ., /, -. HTTP/1.1 does allow for parameters (text/plain; content-encoding=...), so we don't enforce anything at present except printability().
