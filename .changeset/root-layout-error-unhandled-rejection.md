---
'@sveltejs/kit': patch
---

fix: don't surface an unhandled rejection when the root layout `load` throws in the browser and `error.html` is rendered
