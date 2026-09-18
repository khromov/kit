---
'@sveltejs/kit': patch
---

fix: only register a `beforeunload` listener while a `beforeNavigate` callback exists, so that pages are eligible for the back/forward cache
