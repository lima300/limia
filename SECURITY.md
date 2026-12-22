# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.x | Yes |
| Below 1.0 | No (never published) |

Security fixes go to `main` and ship in a new 1.x release of every `@limia-ds` package they affect.

## Reporting a vulnerability

Please don't open a public issue. Report it privately through [GitHub's private vulnerability reporting](https://github.com/lima300/limia/security/advisories/new) (the repository's **Security** tab, then **Report a vulnerability**).

Include what is affected, how to reproduce it and the impact you expect. You'll get an answer within 7 days. Once a fix is released, the advisory is published, with credit to you if you want it.

LIMIA is a component library: the most likely problems are in rendering user content (for example, injected HTML) and in the dependencies it ships.
