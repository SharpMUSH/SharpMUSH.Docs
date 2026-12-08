---
title: "HTTP Events"
description: "SharpMUSH documentation for HTTP Events"
sidebar:
  hidden: true
---

## HTTP Events
- **http\`blocked** (*descriptor*, *ip*, *method*, *path*, *reason*)
- Triggered when an HTTP request is sitelocked !connect, by IP or path. *&lt;reason&gt;* is "IP sitelocked !connect" or "path sitelocked !connect". *&lt;descriptor&gt;* is empty: an HTTP request has no connection of its own.

- **http\`fail** (*descriptor*, *ip*, *reason*)
- Triggered when an HTTP request reaches the http_handler and its body cannot be read: one larger than the server accepts, or malformed chunked data. *&lt;reason&gt;* is the web server's message, and the request is answered with its status. *&lt;descriptor&gt;* is empty.

- **http\`command** (*ip*, *method*, *path*, *status*, *content-type*, *request-length*, *response-length*)
- Triggered after an HTTP command is executed, using the same remaining request lifetime. It is omitted if that lifetime has already expired. If the event exhausts the deadline, the HTTP response is 503; request cancellation also cancels the event.

**Note**: A sitelock rule with deny_silent will not trigger http\`blocked
