---
title: "encrypt()"
description: "SharpMUSH documentation for encrypt()"
sidebar:
  hidden: true
---

## encrypt()

<p class="help-since">Since SharpMUSH 0.9.0</p>

`encrypt(<string>, <password>[, <encode>])`<br>
`decrypt(<string>, <password>[, <encoded>])`

  encrypt() returns an encrypted string produced by a simple password-based encrypted algorithm. Good passwords are long passwords. This is not high-security encryption.

  If the optional `<encode>` argument is true, the resulting string is further encoded in base-64 so that it only contains alphanumeric characters.

  decrypt() decrypts a string encrypted with encrypt(). The `<encoded>` argument indicates that the encrypted string was base-64 encoded.


<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [ENCODE64()](/reference/sharpmush-help/encode64-function/#encode64)
- [DIGEST()](/reference/sharpmush-help/digest-function/#digest)

</nav>

