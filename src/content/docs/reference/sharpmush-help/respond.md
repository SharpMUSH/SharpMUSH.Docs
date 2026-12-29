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
    "@RESPOND/HEADER",
    "@RESPOND/CACHE"
  ],
  "sections": [
    {
      "id": "examples",
      "heading": "Response examples",
      "lookup": "@respond examples"
    },
    {
      "id": "cache",
      "heading": "Keeping a response",
      "lookup": "@respond cache"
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
`@respond/header <name>=<value>`<br>
`@respond/cache <seconds>`

Within the context of an HTTP Player connection, `@respond` is used to modify the headers sent back to the HTTP client.

If an attribute exists, Penn defaults to **200 OK**, and Content-Type **"text/plain"**

- `@respond <code> <text>` changes the 1st line sent to the client (200 OK)
- `@respond/type <text>` replaces the current Content-Type header. (text/plain)
- `@respond/header <name>=<value>` adds a new Header. This can't be undone, as it's appended to a buffer. So you can add multiple headers w/ same name.
- `@respond/cache <seconds>` keeps the response in the server's memory and gives it to everyone who asks for the same address. See [@respond cache](/reference/sharpmush-help/respond/#keeping-a-response).

`@respond` commands are **not** required to be run before any output is sent to the player. For Content-Length purposes, Penn buffers all output before the `@include` finishes.

If `@respond` is run outside of an HTTP Context, the enactor will see "(HTTP): ..." for debugging, but it isn't buffered for output as if it was an active http request.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [@respond examples](/reference/sharpmush-help/respond/#response-examples)
- [@respond cache](/reference/sharpmush-help/respond/#keeping-a-response)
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

### Keeping a response

`@respond/cache <seconds>`

Keeps the response to a GET request for *&lt;seconds&gt;* seconds, from 1 to 86400. Until then, every request for the same path and query string gets the same response, and the attribute does not run. Use it for a response that takes long to build, such as a list of all characters. 0 keeps nothing.

```sharp
> &GET`ROSTER #8=@respond/type application/json; @respond/cache 30; think u(me/FUN`ROSTER)
```

**Everyone gets the same response**, whether they are logged in or not. Do not use it when the response depends on `%<viewer>` or on a request header.

- Only a GET request with the status 200 is kept. A response that starts with `#-1` is not.
- A change in the game shows when the time has passed. There is no way to clear a response sooner.
- The ``HTTP`COMMAND`` event does not run for a request answered from memory.
- All kept responses together take up to 32 MB. Past that, the least recently used are dropped.
- They are not saved. After a restart, the first request runs the attribute again.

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
